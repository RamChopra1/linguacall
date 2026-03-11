import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
import { Prisma } from "@prisma/client";

export async function GET(req: NextRequest) {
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

        // Get filter from query params
        const searchParams = req.nextUrl.searchParams;
        const filter = searchParams.get('filter') || 'all';

        const whereClause: Prisma.WordListWhereInput = { user_id: user.id };
        if (filter === 'learning') {
            whereClause.mastered = false;
        } else if (filter === 'mastered') {
            whereClause.mastered = true;
        }

        const words = await prisma.wordList.findMany({
            where: whereClause,
            orderBy: [
                { times_missed: "desc" },
                { created_at: "desc" }
            ]
        });

        return NextResponse.json({ words }, { status: 200 });

    } catch (err: unknown) {
        console.error("[GET /api/vocabulary]", err);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}
