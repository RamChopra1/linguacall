import { ArrowRight } from "lucide-react";

interface Correction {
    wrong: string;
    correct: string;
    explanation: string;
}

export default function CorrectionCard({ correction }: { correction: Correction }) {
    return (
        <div className="bg-[var(--midnight)] border border-white/5 rounded-xl p-6">
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center mb-4 text-base">
                <div className="font-mono text-[#E84040] line-through bg-black/30 px-3 py-1.5 rounded flex items-center">
                    <span className="opacity-50 text-xs uppercase tracking-wider mr-3 no-underline">Said</span>
                    {correction.wrong}
                </div>

                <ArrowRight className="hidden md:block w-5 h-5 text-[var(--text-dim)]" />
                <div className="text-[var(--text-dim)] text-xs uppercase tracking-wider md:hidden">Should be</div>

                <div className="font-mono text-[var(--sage)] bg-[var(--sage)]/10 px-3 py-1.5 rounded flex items-center">
                    <span className="opacity-50 text-xs uppercase tracking-wider mr-3">Better</span>
                    {correction.correct}
                </div>
            </div>

            <div className="pl-1 border-l-2 border-white/10 ml-2">
                <p className="text-[var(--text-dim)] leading-relaxed pl-3">
                    {correction.explanation}
                </p>
            </div>
        </div>
    );
}
