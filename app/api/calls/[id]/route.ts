import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export async function GET(
    req: NextRequest,
    { params }: { params: { id: string } }
) {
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

        const call = await prisma.call.findUnique({
            where: { id: params.id },
            include: { analysis: true }
        });

        if (!call) {
            return NextResponse.json({ error: "Call not found" }, { status: 404 });
        }

        if (call.user_id !== user.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }

        return NextResponse.json({ call }, { status: 200 });
    } catch (err: unknown) {
        console.error("[GET /api/calls/[id]]", err);
        return NextResponse.json(
            { error: "Failed to fetch call details" },
            { status: 500 }
        );
    }
}
