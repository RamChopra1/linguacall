"use client";

import { useEffect, useState, useMemo } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ScoreChart from "@/components/progress/ScoreChart";

interface ProgressChartData {
    date: string;
    overall: number;
    pronunciation: number;
    vocabulary: number;
    fluency: number;
}

export default function ProgressPage() {
    const [chartData, setChartData] = useState<ProgressChartData[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchProgress = async () => {
            try {
                const res = await fetch("/api/progress");
                if (res.ok) {
                    const json = await res.json();
                    setChartData(json.chartData || []);
                }
            } catch (err) {
                console.error("Failed to load progress data", err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchProgress();
    }, []);

    // Calculate aggregated stats 
    const stats = useMemo(() => {
        if (!chartData || chartData.length === 0) return null;

        let bestSession = { date: "", score: 0 };
        const totalPracticeMins = chartData.length * 10; // Approx 10 mins per call fallback

        chartData.forEach(call => {
            if (call.overall > bestSession.score) {
                bestSession = { date: call.date, score: call.overall };
            }
        });

        // Determine most improved (Simplistic: compare first vs last call average gap)
        let mostImproved = "Keep practicing!";
        if (chartData.length > 1) {
            const first = chartData[0];
            const last = chartData[chartData.length - 1];

            const diffs = [
                { label: "Pronunciation", val: last.pronunciation - first.pronunciation },
                { label: "Vocabulary", val: last.vocabulary - first.vocabulary },
                { label: "Fluency", val: last.fluency - first.fluency }
            ];

            diffs.sort((a, b) => b.val - a.val); // Sort descending

            if (diffs[0].val > 0) {
                mostImproved = `${diffs[0].label} (+${diffs[0].val})`;
            }
        }

        return { bestSession, mostImproved, totalPracticeMins };
    }, [chartData]);

    return (
        <DashboardLayout>
            <div className="mb-10">
                <h1 className="font-playfair text-4xl text-[var(--cream)] mb-2">Your Progress</h1>
                <p className="text-[var(--text-dim)]">Visualize your improvement over time across key language metrics.</p>
            </div>

            {isLoading ? (
                <div className="flex h-[40vh] items-center justify-center">
                    <div className="w-8 h-8 border-2 border-[var(--coral)] border-t-transparent rounded-full animate-spin" />
                </div>
            ) : chartData.length === 0 ? (
                <div className="bg-[var(--surface)] border border-white/5 rounded-xl p-16 text-center flex flex-col items-center">
                    <p className="text-[var(--cream)] text-lg mb-2">No data yet</p>
                    <p className="text-[var(--text-dim)] max-w-sm">
                        Complete your first practice call to unlock the progress charts and learning timeline.
                    </p>
                </div>
            ) : (
                <div className="flex flex-col gap-8">
                    {/* Top Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-[var(--surface)] border border-white/5 rounded-xl p-6">
                            <span className="text-[var(--text-dim)] text-sm font-medium mb-1 block">Best Session</span>
                            <div className="flex items-end justify-between">
                                <span className="font-playfair text-3xl text-[var(--sage)]">{stats?.bestSession.score}</span>
                                <span className="text-[var(--text-dim)] text-sm">{stats?.bestSession.date}</span>
                            </div>
                        </div>
                        <div className="bg-[var(--surface)] border border-white/5 rounded-xl p-6">
                            <span className="text-[var(--text-dim)] text-sm font-medium mb-1 block">Most Improved</span>
                            <div className="font-playfair text-2xl text-[var(--gold)] mt-1">{stats?.mostImproved}</div>
                        </div>
                        <div className="bg-[var(--surface)] border border-white/5 rounded-xl p-6">
                            <span className="text-[var(--text-dim)] text-sm font-medium mb-1 block">Est. Practice Time</span>
                            <div className="flex items-end gap-2">
                                <span className="font-playfair text-3xl text-[var(--cream)]">{stats?.totalPracticeMins}</span>
                                <span className="text-[var(--text-dim)] mb-1">mins</span>
                            </div>
                        </div>
                    </div>

                    {/* Chart Container */}
                    <div className="bg-[var(--surface)] border border-white/5 rounded-xl p-6 md:p-8">
                        <h2 className="font-playfair text-2xl text-[var(--cream)] mb-8">Score History</h2>
                        <ScoreChart data={chartData} />
                    </div>
                </div>
            )}
        </DashboardLayout>
    );
}
