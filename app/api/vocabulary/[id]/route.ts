import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function PATCH(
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

        const body = await req.json();

        if (typeof body.mastered !== "boolean") {
            return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
        }

        // Verify ownership
        const word = await prisma.wordList.findUnique({
            where: { id: params.id }
        });

        if (!word) {
            return NextResponse.json({ error: "Word not found" }, { status: 404 });
        }

        if (word.user_id !== user.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }

        // Update
        const updatedWord = await prisma.wordList.update({
            where: { id: params.id },
            data: { mastered: body.mastered, last_seen_at: new Date() }
        });

        return NextResponse.json({ word: updatedWord }, { status: 200 });

    } catch (err: unknown) {
        console.error("[PATCH /api/vocabulary/[id]]", err);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}
