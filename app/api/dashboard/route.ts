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

        // 1. Fetch Calls Data
        const allCalls = await prisma.call.findMany({
            where: { user_id: user.id, status: "completed" },
            include: { analysis: true },
            orderBy: { created_at: "desc" }
        });

        const totalCalls = allCalls.length;

        // Count calls made THIS month
        const now = new Date();
        const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const callsThisMonth = allCalls.filter(c => new Date(c.created_at) >= firstDayOfMonth).length;

        let totalScore = 0;
        let ratedCalls = 0;
        const recentCorrections: { original: string; corrected: string; note: string }[] = [];

        allCalls.forEach(call => {
            if (call.analysis && call.analysis.overall_score !== null) {
                totalScore += call.analysis.overall_score;
                ratedCalls++;

                // Collect corrections (up to 3 total)
                if (recentCorrections.length < 3 && call.analysis.corrections) {
                    const callCorrections = call.analysis.corrections as Array<{ original: string; corrected: string; note: string }>;
                    if (Array.isArray(callCorrections)) {
                        for (const corr of callCorrections) {
                            if (recentCorrections.length < 3) {
                                recentCorrections.push(corr);
                            }
                        }
                    }
                }
            }
        });

        const avgScore = ratedCalls > 0 ? Math.round(totalScore / ratedCalls) : 0;
        const lastCall = allCalls.length > 0 ? allCalls[0] : null;

        // 2. Fetch Vocabulary Data
        const wordsLearned = await prisma.wordList.count({
            where: { user_id: user.id, mastered: false }
        });

        const wordPreview = await prisma.wordList.findMany({
            where: { user_id: user.id },
            orderBy: [
                { mastered: "asc" }, // Show learning words first
                { times_missed: "desc" }, // Most missed first
                { created_at: "desc" }
            ],
            take: 5
        });

        // 3. Calculate Day Streak
        // Simplistic streak: count consecutive unique days looking backward from most recent call
        let dayStreak = 0;
        if (allCalls.length > 0) {
            // Group calls by Day string
            const callDays = Array.from(new Set(allCalls.map(c =>
                new Date(c.created_at).toISOString().split('T')[0]
            )));

            const today = new Date();
            const todayStr = today.toISOString().split('T')[0];
            const yesterday = new Date(today);
            yesterday.setDate(yesterday.getDate() - 1);
            const yestStr = yesterday.toISOString().split('T')[0];

            // If the latest call isn't today or yesterday, streak is broken
            if (callDays[0] === todayStr || callDays[0] === yestStr) {
                dayStreak = 1;
                let currentDate = new Date(callDays[0]);

                for (let i = 1; i < callDays.length; i++) {
                    const prevDate = new Date(currentDate);
                    prevDate.setDate(prevDate.getDate() - 1);
                    const prevStr = prevDate.toISOString().split('T')[0];

                    if (callDays[i] === prevStr) {
                        dayStreak++;
                        currentDate = prevDate;
                    } else {
                        break;
                    }
                }
            }
        }

        return NextResponse.json({
            profile: user,
            stats: {
                totalCalls,
                callsThisMonth,
                avgScore,
                wordsLearned,
                dayStreak
            },
            lastCall,
            recentCorrections,
            wordPreview
        }, { status: 200 });

    } catch (err: unknown) {
        console.error("[GET /api/dashboard]", err);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}
