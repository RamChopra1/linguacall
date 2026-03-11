interface ScoreBarProps {
    label: string;
    score: number;
}

export default function ScoreBar({ label, score }: ScoreBarProps) {
    // Determine color based on threshold (from prompt: green >75, coral <75)
    // Sage is our green variable.
    const isGood = score >= 75;
    const colorClass = isGood ? "text-[var(--sage)]" : "text-[var(--coral)]";
    const gradientClass = isGood
        ? "bg-gradient-to-r from-[var(--sage)] to-[#9FB8A2]"
        : "bg-gradient-to-r from-[var(--coral)] to-[#F4855C]";

    return (
        <div className="bg-[var(--surface)] border border-white/5 rounded-xl p-6 w-full flex flex-col justify-center">
            <div className="flex justify-between items-end mb-3">
                <span className="text-sm font-medium text-[var(--cream)]">{label}</span>
                <span className={`font-playfair text-3xl ${colorClass}`}>{score}</span>
            </div>
            <div className="w-full h-2.5 bg-white/5 rounded-full overflow-hidden">
                <div
                    className={`h-full ${gradientClass} rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: `${score}%` }}
                />
            </div>
        </div>
    );
}
