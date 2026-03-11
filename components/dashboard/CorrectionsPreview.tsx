import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Correction {
    wrong: string;
    correct: string;
    explanation: string;
}

interface CorrectionsPreviewProps {
    corrections: Correction[];
}

export default function CorrectionsPreview({ corrections }: CorrectionsPreviewProps) {
    if (!corrections || corrections.length === 0) {
        return null;
    }

    const previewCorrections = corrections.slice(0, 3);

    return (
        <div className="w-full">
            <div className="flex items-center justify-between mb-6">
                <h2 className="font-playfair text-2xl text-[var(--cream)]">Recent Corrections</h2>
                <Link
                    href="/calls"
                    className="flex items-center gap-2 text-sm text-[var(--text-dim)] hover:text-[var(--coral)] transition-colors"
                >
                    View All
                    <ArrowRight className="w-4 h-4" />
                </Link>
            </div>

            <div className="grid gap-4">
                {previewCorrections.map((corr, idx) => (
                    <div key={idx} className="bg-[var(--surface)] border border-white/5 rounded-xl p-5">
                        <div className="flex flex-col md:flex-row gap-2 md:gap-4 md:items-center mb-3 text-sm">
                            <span className="font-mono text-[#E84040] line-through bg-black/20 px-2 py-1 rounded">
                                {corr.wrong}
                            </span>
                            <ArrowRight className="hidden md:block w-4 h-4 text-[var(--text-dim)]" />
                            <span className="font-mono text-[var(--sage)] bg-[var(--sage)]/10 px-2 py-1 rounded">
                                {corr.correct}
                            </span>
                        </div>
                        <p className="text-[var(--text-dim)] text-sm leading-relaxed">
                            {corr.explanation}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
