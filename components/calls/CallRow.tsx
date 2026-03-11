import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Call } from "@/types/call";

interface CallRowProps {
    call: Call;
}

export default function CallRow({ call }: CallRowProps) {
    const analysis = call.analysis;
    const score = analysis?.overall_score || 0;

    const dateObj = new Date(call.created_at);
    const dateStr = dateObj.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
    const timeStr = dateObj.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

    const language = call.user?.target_language || "Language";
    const durationMins = Math.round((call.duration_secs || 0) / 60);

    let statusElement;
    if (call.status === "completed") {
        statusElement = (
            <span className="inline-flex items-center px-2.5 py-1 rounded text-xs font-medium bg-[var(--sage)]/10 text-[var(--sage)]">
                Completed
            </span>
        );
    } else if (call.status === "missed") {
        statusElement = (
            <span className="inline-flex items-center px-2.5 py-1 rounded text-xs font-medium bg-[#E84040]/10 text-[#E84040]">
                Missed
            </span>
        );
    } else {
        statusElement = (
            <span className="inline-flex items-center px-2.5 py-1 rounded text-xs font-medium bg-[var(--coral)]/10 text-[var(--coral)]">
                Scheduled
            </span>
        );
    }

    const scoreColorClass = score >= 75 ? "text-[var(--sage)]" : "text-[var(--coral)]";

    return (
        <Link
            href={`/calls/${call.id}`}
            className="group flex flex-col md:flex-row md:items-center justify-between bg-[var(--surface)] hover:bg-[var(--surface2)] border border-white/5 rounded-xl p-5 mb-3 transition-colors text-sm"
        >
            {/* Date & Time */}
            <div className="flex flex-col mb-3 md:mb-0 w-48">
                <span className="text-[var(--cream)] font-medium mb-0.5">{dateStr}</span>
                <span className="text-[var(--text-dim)]">{timeStr}</span>
            </div>

            {/* Language & Duration */}
            <div className="flex flex-col mb-3 md:mb-0 w-32">
                <span className="text-[var(--cream)] mb-0.5">{language}</span>
                <span className="text-[var(--text-dim)] hidden md:block">{durationMins} min</span>
            </div>

            {/* Score */}
            <div className="flex flex-col mb-4 md:mb-0 w-24">
                <span className="text-[var(--text-dim)] text-xs mb-0.5">Score</span>
                {call.status === "completed" && score > 0 ? (
                    <span className={`font-playfair font-semibold text-lg ${scoreColorClass}`}>
                        {score}
                    </span>
                ) : (
                    <span className="text-[var(--text-dim)]">-</span>
                )}
            </div>

            {/* Status & Arrow */}
            <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto">
                {statusElement}
                <div className="w-8 flex justify-end">
                    <ArrowRight className="w-5 h-5 text-[var(--text-dim)] group-hover:text-[var(--coral)] transition-colors" />
                </div>
            </div>
        </Link>
    );
}
