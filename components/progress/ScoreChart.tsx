"use client";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend
} from "recharts";

interface ScoreData {
    date: string;
    overall: number;
    pronunciation: number;
    vocabulary: number;
    fluency: number;
}

interface ScoreChartProps {
    data: ScoreData[];
}

export default function ScoreChart({ data }: ScoreChartProps) {
    if (!data || data.length === 0) {
        return (
            <div className="h-full w-full flex items-center justify-center text-[var(--text-dim)]">
                Not enough historical data to generate progress charts.
            </div>
        );
    }

    const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { color: string; name: string; value: number }[]; label?: string }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-[var(--surface)] border border-white/10 px-4 py-3 rounded-xl shadow-xl">
                    <p className="text-[var(--cream)] font-medium mb-3">{label}</p>
                    {payload.map((entry: { color: string; name: string; value: number }, index: number) => (
                        <div key={index} className="flex items-center gap-2 mb-1.5 text-sm">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                            <span className="text-[var(--text-dim)]">{entry.name}:</span>
                            <span className="font-playfair font-bold text-[var(--cream)] ml-auto">{entry.value}</span>
                        </div>
                    ))}
                </div>
            );
        }
        return null;
    };

    return (
        <div className="w-full h-full min-h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart
                    data={data}
                    margin={{
                        top: 20,
                        right: 30,
                        left: 20,
                        bottom: 20,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis
                        dataKey="date"
                        stroke="rgba(255,255,255,0.3)"
                        tick={{ fill: "#9A8A72", fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                        dy={10}
                    />
                    <YAxis
                        stroke="rgba(255,255,255,0.3)"
                        tick={{ fill: "#9A8A72", fontSize: 12, fontFamily: "'DM Mono', monospace" }}
                        axisLine={false}
                        tickLine={false}
                        domain={[0, 100]}
                        dx={-10}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)' }} />
                    <Legend
                        verticalAlign="top"
                        height={60}
                        iconType="circle"
                        wrapperStyle={{ fontSize: "14px", color: "var(--cream)" }}
                    />
                    <Line
                        type="monotone"
                        dataKey="overall"
                        name="Overall"
                        stroke="var(--coral)"
                        strokeWidth={4}
                        dot={{ r: 5, fill: "var(--coral)", strokeWidth: 0 }}
                        activeDot={{ r: 8, strokeWidth: 0 }}
                    />
                    <Line
                        type="monotone"
                        dataKey="pronunciation"
                        name="Pronunciation (estimate)"
                        stroke="var(--sage)"
                        strokeWidth={3}
                        dot={false}
                    />
                    <Line
                        type="monotone"
                        dataKey="vocabulary"
                        name="Vocabulary"
                        stroke="var(--gold)"
                        strokeWidth={3}
                        dot={false}
                    />
                    <Line
                        type="monotone"
                        dataKey="fluency"
                        name="Fluency"
                        stroke="#807A71" // cream-dim mapping approximation
                        strokeWidth={3}
                        dot={false}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
