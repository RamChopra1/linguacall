import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { initiateCall } from "@/lib/retell";

export async function POST(req: NextRequest): Promise<NextResponse> {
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

        const callId = await initiateCall(user.id, user.phone_number, user.target_language);

        return NextResponse.json({ success: true, callId }, { status: 200 });
    } catch (err: any) {
        console.error("[POST /api/calls/trigger]", err);
        return NextResponse.json(
            { error: err.message || "Failed to trigger call" },
            { status: 500 }
        );
    }
}
