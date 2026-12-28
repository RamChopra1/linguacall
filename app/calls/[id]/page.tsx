"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ScoreBar from "@/components/calls/ScoreBar";
import CorrectionCard from "@/components/calls/CorrectionCard";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useParams } from "next/navigation";
import { Call } from "@/types/call";

export default function CallDetailPage() {
    const params = useParams();
    const id = params.id as string;

    const [call, setCall] = useState<Call | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchCall = async () => {
            try {
                const res = await fetch(`/api/calls/${id}`);
                if (res.ok) {
                    const json = await res.json();
                    setCall(json.call);
                }
            } catch (err) {
                console.error("Failed to load call detail", err);
            } finally {
                setIsLoading(false);
            }
        };

        if (id) fetchCall();
    }, [id]);

    if (isLoading) {
        return (
            <DashboardLayout>
                <div className="flex h-[60vh] items-center justify-center">
                    <div className="w-8 h-8 border-2 border-[var(--coral)] border-t-transparent rounded-full animate-spin" />
                </div>
            </DashboardLayout>
        );
    }

    if (!call) {
        return (
            <DashboardLayout>
                <div className="text-center text-[var(--text-dim)] pt-20">Call not found</div>
            </DashboardLayout>
        );
    }

    const analysis = call.analysis;
    const dateStr = new Date(call.created_at).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
    const durationMins = Math.round((call.duration_secs || 0) / 60);

    return (
        <DashboardLayout>
            <div className="mb-8">
                <Link href="/calls" className="text-[var(--text-dim)] hover:text-[var(--cream)] flex items-center gap-2 mb-6 w-fit transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    Back to Call History
                </Link>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <h1 className="font-playfair text-4xl text-[var(--cream)]">Session Report</h1>
                    <div className="flex items-center gap-4 text-[var(--text-dim)] font-medium">
                        <span>{dateStr}</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                        <span>{durationMins} min</span>
                    </div>
                </div>
            </div>

            {/* Scores Row */}
            {analysis ? (
                <>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                        <ScoreBar label="Overall Score" score={analysis.overall_score || 0} />
                        <ScoreBar label="Pronunciation (estimate)" score={analysis.pronunciation_score || 0} />
                        <ScoreBar label="Vocabulary" score={analysis.vocabulary_score || 0} />
                        <ScoreBar label="Fluency" score={analysis.fluency_score || 0} />
                    </div>

                    {/* AI Feedback */}
                    <div className="bg-[var(--surface)] border-l-4 border-[var(--coral)] rounded-r-xl p-8 mb-10 shadow-lg">
                        <h2 className="font-playfair italic text-2xl text-[var(--cream)] mb-4">Coach Feedback</h2>
                        <p className="text-[var(--cream)] text-base md:text-lg leading-relaxed">
                            {analysis.ai_feedback}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                        {/* Corrections */}
                        {analysis.corrections && analysis.corrections.length > 0 && (
                            <div>
                                <h2 className="font-playfair text-2xl text-[var(--cream)] mb-6">Corrections</h2>
                                <div className="flex flex-col gap-4">
                                    {analysis.corrections.map((corr, idx) => (
                                        <CorrectionCard key={idx} correction={corr} />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* New Words Extracted */}
                        {analysis.new_words && analysis.new_words.length > 0 && (
                            <div>
                                <h2 className="font-playfair text-2xl text-[var(--cream)] mb-6">New Vocabulary</h2>
                                <div className="flex flex-col gap-4">
                                    {analysis.new_words.map((word, idx) => (
                                        <div key={idx} className="bg-[var(--surface)] border border-white/5 rounded-xl p-6">
                                            <h3 className="font-playfair text-2xl text-[var(--cream)] mb-2">{word.word}</h3>
                                            <p className="text-[var(--text-dim)] font-medium mb-3">{word.definition}</p>
                                            <p className="text-[var(--text-dim)] text-sm italic border-l-2 border-white/10 pl-3">
                                                &quot;{word.example}&quot;
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </>
            ) : (
                <div className="bg-[var(--surface)] rounded-xl p-10 text-center flex flex-col items-center">
                    <p className="text-[var(--cream)] text-lg mb-2">Analysis Pending</p>
                    <p className="text-[var(--text-dim)]">This call has not been fully processed by the AI yet. Check back soon.</p>
                </div>
            )}
        </DashboardLayout>
    );
}
