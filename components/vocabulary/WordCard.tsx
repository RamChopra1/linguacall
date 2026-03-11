"use client";

import { useState } from "react";
import { Check, XCircle } from "lucide-react";

import { Word } from "@/types/vocabulary";

interface WordCardProps {
    word: Word;
    onMasteredToggle?: (id: string, isMastered: boolean) => void;
}

export default function WordCard({ word, onMasteredToggle }: WordCardProps) {
    const [isMastered, setIsMastered] = useState(word.mastered);
    const [isLoading, setIsLoading] = useState(false);

    const handleToggle = async () => {
        setIsLoading(true);
        try {
            const res = await fetch(`/api/vocabulary/${word.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ mastered: !isMastered }),
            });

            if (res.ok) {
                const newStatus = !isMastered;
                setIsMastered(newStatus);
                if (onMasteredToggle) {
                    onMasteredToggle(word.id, newStatus);
                }
            } else {
                console.error("Failed to update mastered status");
            }
        } catch (error) {
            console.error("Error updating word:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-[var(--surface)] border border-white/5 rounded-xl p-6 flex flex-col justify-between h-full group transition-all hover:bg-[var(--surface2)]">
            <div>
                <div className="flex justify-between items-start mb-4">
                    <h3 className="font-playfair text-2xl text-[var(--cream)]">{word.word}</h3>
                    {word.times_missed > 0 && (
                        <div className="flex items-center gap-1 bg-[var(--coral)]/10 text-[var(--coral)] px-2.5 py-1 rounded text-xs font-mono">
                            <XCircle className="w-3.5 h-3.5" />
                            Missed {word.times_missed}
                        </div>
                    )}
                </div>

                <p className="text-[var(--text-dim)] font-medium mb-4">
                    {word.translation}
                </p>

                {word.example && (
                    <div className="bg-black/20 p-4 rounded-lg border-l-2 border-[var(--text-dim)]/30 mb-6">
                        <p className="text-[var(--text-dim)] text-sm italic">
                            &quot;{word.example}&quot;
                        </p>
                    </div>
                )}
            </div>

            <div className="mt-auto">
                {isMastered ? (
                    <div className="flex items-center gap-2 text-[var(--sage)] bg-[var(--sage)]/10 px-4 py-2.5 rounded font-medium justify-center transition-colors">
                        <Check className="w-5 h-5" />
                        Mastered
                    </div>
                ) : (
                    <button
                        onClick={handleToggle}
                        disabled={isLoading}
                        className="w-full flex items-center justify-center gap-2 bg-transparent border border-white/10 text-[var(--cream)] hover:border-[var(--sage)] hover:text-[var(--sage)] px-4 py-2.5 rounded font-medium transition-colors disabled:opacity-50"
                    >
                        {isLoading ? (
                            <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        ) : (
                            <Check className="w-5 h-5" />
                        )}
                        Mark as Mastered
                    </button>
                )}
            </div>
        </div>
    );
}
