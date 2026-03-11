import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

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

        // Fetch completed calls with analysis
        const allCalls = await prisma.call.findMany({
            where: { user_id: user.id, status: "completed" },
            include: { analysis: true },
            orderBy: { created_at: "asc" } // Oldest first for chronological line graph
        });

        // Map to Recharts friendly format
        const chartData = allCalls
            .filter(c => c.analysis && c.analysis.overall_score !== null)
            .map((call) => {
                const dateObj = new Date(call.created_at);
                const dateStr = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

                return {
                    date: dateStr,
                    overall: call.analysis?.overall_score || 0,
                    pronunciation: call.analysis?.pronunciation_score || 0,
                    vocabulary: call.analysis?.vocabulary_score || 0,
                    fluency: call.analysis?.fluency_score || 0,
                };
            });

        return NextResponse.json({ chartData }, { status: 200 });

    } catch (err: unknown) {
        console.error("[GET /api/progress]", err);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}
