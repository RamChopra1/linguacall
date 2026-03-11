interface StatsRowProps {
    totalCalls: number;
    avgScore: number;
    wordsLearned: number;
    dayStreak: number;
}

export default function StatsRow({ totalCalls, avgScore, wordsLearned, dayStreak }: StatsRowProps) {
    const stats = [
        { label: "Total Calls", value: totalCalls },
        { label: "Avg Score", value: avgScore > 0 ? avgScore : "-" },
        { label: "Words Learned", value: wordsLearned },
        { label: "Day Streak", value: dayStreak }
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
            {stats.map((stat) => (
                <div
                    key={stat.label}
                    className="bg-[var(--surface)] border border-white/5 rounded-xl p-6 flex flex-col items-start justify-center"
                >
                    <span className="text-[var(--text-dim)] text-sm font-medium mb-1">
                        {stat.label}
                    </span>
                    <span className="font-playfair text-4xl text-[var(--cream)]">
                        {stat.value}
                    </span>
                </div>
            ))}
        </div>
    );
}
