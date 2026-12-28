import { NextRequest, NextResponse } from "next/server";
import Retell from "retell-sdk";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
import { analyzeCall } from "@/lib/analysis";
import { RetellWebhookPayload } from "@/types/retell";

export async function POST(req: NextRequest): Promise<NextResponse> {
    try {
        const rawBody = await req.text();
        const signature = req.headers.get("x-retell-signature");

        if (!signature || !process.env.RETELL_API_KEY) {
            console.error("[RetellWebhook] Missing signature or API key");
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        // The signature header is "v=<timestamp>,d=<digest>" and the digest covers body + timestamp,
        // so use Retell's own check. It also rejects messages older than 5 minutes.
        const isValid = await Retell.verify(rawBody, process.env.RETELL_API_KEY, signature);
        if (!isValid) {
            console.error("[RetellWebhook] Invalid signature");
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const payload = JSON.parse(rawBody) as RetellWebhookPayload;

        // Ignore everything except the definitive end of a call
        if (payload.event !== "call_ended") {
            return NextResponse.json({ success: true }, { status: 200 });
        }

        const callData = payload.call;

        if (!callData || !callData.call_id) {
            console.error("[RetellWebhook] Missing call data in payload");
            // Return 200 so Retell doesn't retry an invalid payload forever
            return NextResponse.json({ success: true }, { status: 200 });
        }

        console.log(`[RetellWebhook] Processing call_ended for ${callData.call_id}`);

        // Find the matched Call in our schema
        const callParent = await prisma.call.findUnique({
            where: { retell_call_id: callData.call_id },
            include: { user: true }
        });

        if (!callParent) {
            console.error(`[RetellWebhook] Could not find call in DB: ${callData.call_id}`);
            return NextResponse.json({ success: true }, { status: 200 });
        }

        // Calculate duration logic
        const startedAt = new Date(callData.start_timestamp);
        const endedAt = new Date(callData.end_timestamp);
        const durationSecs = Math.round((endedAt.getTime() - startedAt.getTime()) / 1000);

        // Update call row
        await prisma.call.update({
            where: { id: callParent.id },
            data: {
                status: "completed",
                transcript: callData.transcript,
                started_at: startedAt,
                ended_at: endedAt,
                duration_secs: durationSecs > 0 ? durationSecs : 0
            }
        });

        // Log call quality metrics for debugging
        console.log('[CallQuality]', {
            callId: callData.call_id,
            durationSecs: durationSecs,
            disconnectionReason: callData.disconnection_reason,
            callCost: callData.call_cost,
            transcript_length: callData.transcript?.length ?? 0,
        });

        // Trigger analysis pipeline entirely asynchronously so webhook responds FAST
        // Anthropic requests take 5-10 seconds depending on Haiku capacity
        try {
            await analyzeCall(
                callParent.id,
                callData.transcript,
                callParent.user.target_language,
                callParent.user.proficiency || "Beginner"
            );
        } catch (analysisErr) {
            console.error("[RetellWebhook] Analysis pipeline failed, but webhook succeeded:", analysisErr);
        }

        return NextResponse.json({ success: true }, { status: 200 });
    } catch (err: unknown) {
        console.error("[RetellWebhook]", err);
        return NextResponse.json({ success: true }, { status: 200 }); // Always 200 prevent eternal retries
    }
}
