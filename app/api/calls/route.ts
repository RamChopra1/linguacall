import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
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

        const calls = await prisma.call.findMany({
            where: { user_id: user.id },
            include: { analysis: true },
            orderBy: { created_at: "desc" }
        });

        return NextResponse.json({ calls }, { status: 200 });
    } catch (err: unknown) {
        console.error("[GET /api/calls]", err);
        return NextResponse.json({ error: "Failed to fetch calls" }, { status: 500 });
    }
}
