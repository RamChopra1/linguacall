"use client";

import { useEffect, useState, useMemo } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import WordCard from "@/components/vocabulary/WordCard";
import { Word } from "@/types/vocabulary";

type FilterType = "all" | "learning" | "mastered";

export default function VocabularyPage() {
    const [words, setWords] = useState<Word[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeFilter, setActiveFilter] = useState<FilterType>("all");

    useEffect(() => {
        const fetchWords = async () => {
            try {
                const res = await fetch(`/api/vocabulary?filter=${activeFilter}`);
                if (res.ok) {
                    const json = await res.json();
                    setWords(json.words || []);
                }
            } catch (err) {
                console.error("Failed to load vocabulary", err);
            } finally {
                setIsLoading(false);
            }
        };

        setIsLoading(true);
        fetchWords();
    }, [activeFilter]);

    const handleMasteredToggle = (id: string, isMastered: boolean) => {
        // Optimistically update the local state without re-fetching
        // If we are currently watching a specific filter tab, we might want to remove the card,
        // but for smooth UX, we'll just let it turn green/back and wait for a tab switch to re-filter
        setWords(current =>
            current.map(w => w.id === id ? { ...w, mastered: isMastered } : w)
        );
    };

    const stats = useMemo(() => {
        const total = words.length;
        const mastered = words.filter(w => w.mastered).length;
        const learning = total - mastered;
        return { total, mastered, learning };
    }, [words]);

    return (
        <DashboardLayout>
            <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="font-playfair text-4xl text-[var(--cream)] mb-2">Your Vocabulary</h1>
                    <p className="text-[var(--text-dim)]">Track and master the words you&apos;ve learned from past sessions.</p>
                </div>

                {/* Stats Row */}
                <div className="flex bg-[var(--surface)] border border-white/5 rounded-lg overflow-hidden shrink-0">
                    <div className="px-5 py-3 border-r border-white/5">
                        <div className="text-[var(--text-dim)] text-xs mb-1">Total Words</div>
                        <div className="font-playfair text-xl text-[var(--cream)]">{stats.total}</div>
                    </div>
                    <div className="px-5 py-3 border-r border-white/5">
                        <div className="text-[var(--text-dim)] text-xs mb-1">Mastered</div>
                        <div className="font-playfair text-xl text-[var(--sage)]">{stats.mastered}</div>
                    </div>
                    <div className="px-5 py-3">
                        <div className="text-[var(--text-dim)] text-xs mb-1">Learning</div>
                        <div className="font-playfair text-xl text-[var(--coral)]">{stats.learning}</div>
                    </div>
                </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 mb-8 border-b border-white/5 pb-1">
                {(["all", "learning", "mastered"] as FilterType[]).map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveFilter(tab)}
                        className={`capitalize px-4 py-2 font-medium text-sm transition-colors border-b-2 ${activeFilter === tab
                                ? "text-[var(--coral)] border-[var(--coral)]"
                                : "text-[var(--text-dim)] border-transparent hover:text-[var(--cream)]"
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {isLoading ? (
                <div className="flex h-[40vh] items-center justify-center">
                    <div className="w-8 h-8 border-2 border-[var(--coral)] border-t-transparent rounded-full animate-spin" />
                </div>
            ) : words.length === 0 ? (
                <div className="bg-[var(--surface)] border border-white/5 rounded-xl p-16 text-center flex flex-col items-center">
                    <p className="text-[var(--cream)] text-lg mb-2">No words found</p>
                    <p className="text-[var(--text-dim)] max-w-sm">
                        {activeFilter === "all"
                            ? "Your extracted vocabulary will appear here after your first conversation."
                            : `You don't have any words in the '${activeFilter}' category right now.`}
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {words.map((word) => (
                        <WordCard
                            key={word.id}
                            word={word}
                            onMasteredToggle={handleMasteredToggle}
                        />
                    ))}
                </div>
            )}
        </DashboardLayout>
    );
}
