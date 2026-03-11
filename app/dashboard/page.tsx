"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatsRow from "@/components/dashboard/StatsRow";
import LastCallCard from "@/components/dashboard/LastCallCard";
import CorrectionsPreview from "@/components/dashboard/CorrectionsPreview";
import WordPreview from "@/components/dashboard/WordPreview";
import { TestCallButton } from "@/components/dashboard/TestCallButton";
import UpgradeBanner from "@/components/dashboard/UpgradeBanner";
import { Call } from "@/types/call";
import { Correction } from "@/types/analysis";
import { Word } from "@/types/vocabulary";

interface DashboardData {
    profile: {
        subscription_tier: string;
    };
    stats: {
        totalCalls: number;
        callsThisMonth: number;
        avgScore: number;
        wordsLearned: number;
        dayStreak: number;
    };
    lastCall: Call | null;
    recentCorrections: Correction[];
    wordPreview: Word[];
}

export default function Dashboard() {
    const [data, setData] = useState<DashboardData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [showToast, setShowToast] = useState(false);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const res = await fetch("/api/dashboard");
                if (res.ok) {
                    const json = await res.json();
                    setData(json);
                }
            } catch (err) {
                console.error("Failed to load dashboard data", err);
            } finally {
                setIsLoading(false);
            }
        };

        const checkUpgradeAndFetch = async () => {
            if (typeof window !== "undefined") {
                const searchParams = new URLSearchParams(window.location.search);
                if (searchParams.get("upgraded") === "true") {
                    try {
                        const upgradeRes = await fetch("/api/users/me", {
                            method: "PATCH",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ subscription_tier: "pro" })
                        });

                        if (upgradeRes.ok) {
                            setShowToast(true);
                            setTimeout(() => setShowToast(false), 5000);
                            window.history.replaceState({}, document.title, window.location.pathname);
                        }
                    } catch (err) {
                        console.error("Failed to process upgrade", err);
                    }
                }
            }
            await fetchDashboardData();
        };

        checkUpgradeAndFetch();
    }, []);

    if (isLoading) {
        return (
            <DashboardLayout>
                <div className="flex h-[60vh] items-center justify-center">
                    <div className="w-8 h-8 flex border-2 border-[var(--coral)] border-t-transparent rounded-full animate-spin" />
                </div>
            </DashboardLayout>
        );
    }

    if (!data) {
        return (
            <DashboardLayout>
                <div className="text-center text-[var(--text-dim)] pt-20">
                    Failed to load dashboard
                </div>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout>
            {showToast && (
                <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[var(--surface)] border border-[var(--sage)] shadow-sm px-4 py-2 rounded-lg flex items-center gap-2 transition-all">
                    <span className="text-[var(--sage)] font-medium">Welcome to Pro! 🎉</span>
                </div>
            )}

            {/* Header Area */}
            <div className="mb-10">
                <h1 className="font-playfair text-4xl text-[var(--cream)] mb-2">
                    Good {new Date().getHours() < 12 ? "morning" : new Date().getHours() < 18 ? "afternoon" : "evening"}
                </h1>
                <div className="flex items-center gap-3">
                    <p className="text-[var(--text-dim)]">
                        Here is your learning summary
                    </p>
                    {data.lastCall && data.lastCall.status === "scheduled" && (
                        <div className="flex items-center gap-2 bg-[var(--coral)]/10 text-[var(--coral)] px-3 py-1 rounded-full text-sm font-medium">
                            <span className="w-2 h-2 rounded-full bg-[var(--coral)] animate-pulse" />
                            Live Call Setup
                        </div>
                    )}
                </div>
            </div>

            {/* Upgrade Upsell for Free Users */}
            {data.profile?.subscription_tier !== "pro" && (
                <UpgradeBanner totalCallsThisMonth={data.stats.callsThisMonth} />
            )}

            {/* Test Call Trigger */}
            <TestCallButton />

            {/* Stats Row */}
            <div className="mb-10">
                <StatsRow
                    totalCalls={data.stats.totalCalls}
                    avgScore={data.stats.avgScore}
                    wordsLearned={data.stats.wordsLearned}
                    dayStreak={data.stats.dayStreak}
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
                {/* Left Column */}
                <div className="flex flex-col gap-8">
                    <LastCallCard call={data.lastCall} />
                </div>

                {/* Right Column */}
                <div className="flex flex-col gap-8">
                    {data.recentCorrections?.length > 0 && (
                        <CorrectionsPreview corrections={data.recentCorrections} />
                    )}
                </div>
            </div>

            {/* Bottom Full Width Area */}
            {data.wordPreview?.length > 0 && (
                <WordPreview words={data.wordPreview} />
            )}
        </DashboardLayout>
    );
}
