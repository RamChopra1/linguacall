import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { Word } from "@/types/vocabulary";

interface WordPreviewProps {
    words: Word[];
}

export default function WordPreview({ words }: WordPreviewProps) {
    if (!words || words.length === 0) {
        return null;
    }

    const previewWords = words.slice(0, 5);

    return (
        <div className="w-full mt-10 mb-10">
            <div className="flex items-center justify-between mb-6">
                <h2 className="font-playfair text-2xl text-[var(--cream)]">Words to Review</h2>
                <Link
                    href="/vocabulary"
                    className="flex items-center gap-2 text-sm text-[var(--text-dim)] hover:text-[var(--coral)] transition-colors"
                >
                    View Full List
                    <ArrowRight className="w-4 h-4" />
                </Link>
            </div>

            <div className="bg-[var(--surface)] border border-white/5 rounded-xl overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-white/5 bg-black/20 text-sm">
                            <th className="font-medium text-[var(--text-dim)] p-4 w-1/3">Word</th>
                            <th className="font-medium text-[var(--text-dim)] p-4 w-1/3">Translation</th>
                            <th className="font-medium text-[var(--text-dim)] p-4 text-center">Missed</th>
                            <th className="font-medium text-[var(--text-dim)] p-4 w-32">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-sm">
                        {previewWords.map((word) => (
                            <tr key={word.id} className="hover:bg-white/[0.02] transition-colors">
                                <td className="p-4 font-playfair text-lg text-[var(--cream)]">{word.word}</td>
                                <td className="p-4 text-[var(--text-dim)]">{word.translation}</td>
                                <td className="p-4 text-center">
                                    <span className="inline-flex items-center justify-center min-w-[24px] h-6 rounded-full bg-black/40 text-[var(--coral)] font-mono text-xs">
                                        {word.times_missed}
                                    </span>
                                </td>
                                <td className="p-4 text-[var(--text-dim)]">
                                    {word.mastered ? (
                                        <div className="flex items-center gap-1.5 text-[var(--sage)] font-medium">
                                            <Check className="w-4 h-4" />
                                            <span>Mastered</span>
                                        </div>
                                    ) : (
                                        <span className="text-[var(--coral)] font-medium">Learning</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
