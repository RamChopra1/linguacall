import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Call } from "@/types/call";

interface LastCallCardProps {
    call: Call | null;
}

export default function LastCallCard({ call }: LastCallCardProps) {
    if (!call) {
        return (
            <div className="bg-[var(--surface)] border border-white/5 rounded-xl p-8 flex flex-col items-center justify-center min-h-[300px] text-center">
                <h3 className="font-playfair text-2xl text-[var(--cream)] mb-2">No calls yet</h3>
                <p className="text-[var(--text-dim)] mb-6 max-w-sm">
                    Your first call report will appear here. Schedule your first practice session to get started.
                </p>
                <Link
                    href="/onboarding"
                    className="bg-[var(--coral)] text-white font-medium py-3 px-6 rounded hover:bg-[#D55A30] transition-colors"
                >
                    Set Up My Calls
                </Link>
            </div>
        );
    }

    const analysis = call.analysis;
    const scores = [
        { label: "Overall", value: analysis?.overall_score || 0 },
        { label: "Pronunciation (estimate)", value: analysis?.pronunciation_score || 0 },
        { label: "Vocabulary", value: analysis?.vocabulary_score || 0 },
        { label: "Fluency", value: analysis?.fluency_score || 0 },
    ];

    const dateStr = new Date(call.created_at).toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
    const language = call.user?.target_language || "Language";

    return (
        <div className="bg-[var(--surface)] border border-white/5 rounded-xl p-8 flex flex-col h-full">
            <div className="flex items-center justify-between mb-8">
                <h2 className="font-playfair text-2xl text-[var(--cream)]">
                    Last Call <span className="text-[var(--text-dim)] text-lg">· {language} · {dateStr}</span>
                </h2>
                <Link
                    href={`/calls/${call.id}`}
                    className="flex items-center gap-2 text-sm text-[var(--text-dim)] hover:text-[var(--coral)] transition-colors"
                >
                    View Full Report
                    <ArrowRight className="w-4 h-4" />
                </Link>
            </div>

            <div className="flex flex-col gap-6 flex-grow justify-center">
                {scores.map((score) => (
                    <div key={score.label} className="w-full">
                        <div className="flex justify-between items-end mb-2">
                            <span className="text-sm font-medium text-[var(--cream)]">{score.label}</span>
                            <span className="font-playfair text-xl text-[var(--coral)]">{score.value}</span>
                        </div>
                        <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-[var(--coral)] to-[#F4855C] rounded-full"
                                style={{ width: `${score.value}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
