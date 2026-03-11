import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { initiateCall } from "@/lib/retell";

export const dynamic = "force-dynamic";

export async function POST(): Promise<NextResponse> {
    try {
        const { userId: clerkId } = await auth();

        if (!clerkId) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const user = await prisma.user.findUnique({
            where: { clerk_id: clerkId }
        });

        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        if (!user.phone_number || user.phone_number.startsWith("PENDING_")) {
            return NextResponse.json({
                error: "Phone number not set. Please complete onboarding with a real number."
            }, { status: 400 });
        }

        // --- ENFORCE SUBSCRIPTION LIMITS ---
        const now = new Date();
        const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

        const callsThisMonth = await prisma.call.count({
            where: {
                user_id: user.id,
                created_at: { gte: firstDayOfMonth }
            }
        });

        const isPro = user.subscription_tier === "pro";
        const maxCalls = isPro ? 8 : 7; // Temporarily increased for testing

        if (callsThisMonth >= maxCalls) {
            return NextResponse.json(
                { error: "Call limit reached", upgradeUrl: "/pricing" },
                { status: 403 }
            );
        }
        // -----------------------------------

        const callId = await initiateCall(
            user.id, 
            user.phone_number, 
            user.target_language,
            user.target_accent || "Standard",
            user.proficiency || "Beginner",
            user.full_name || "Student"
        );

        return NextResponse.json({ success: true, callId }, { status: 200 });
    } catch (err: unknown) {
        console.error("[POST /api/calls/trigger]", err);
        const message = err instanceof Error ? err.message : "Unknown error";
        return NextResponse.json(
            { error: "Call failed to connect. Please try again.", details: message },
            { status: 500 }
        );
    }
}
