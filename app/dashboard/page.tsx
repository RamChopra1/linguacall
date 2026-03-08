import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Phone, BarChart3, BookOpen, Settings, Calendar } from "lucide-react";

export default async function DashboardPage() {
    const { userId } = await auth();
    if (!userId) redirect("/sign-in");

    return (
        <div className="min-h-screen bg-[#0f0e17] text-white">
            {/* Header */}
            <header className="border-b border-white/5 px-6 md:px-12 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                        <Phone className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-bold text-xl">LinguaCall</span>
                </div>
                <nav className="hidden md:flex items-center gap-6 text-sm text-zinc-400">
                    <Link href="/dashboard" className="text-white font-medium">Dashboard</Link>
                    <Link href="/schedule" className="hover:text-white transition-colors">Schedule</Link>
                    <Link href="/progress" className="hover:text-white transition-colors">Progress</Link>
                    <Link href="/vocabulary" className="hover:text-white transition-colors">Vocabulary</Link>
                    <Link href="/settings" className="hover:text-white transition-colors">Settings</Link>
                </nav>
            </header>

            {/* Main */}
            <main className="max-w-6xl mx-auto px-6 md:px-12 py-12">
                {/* Welcome */}
                <div className="mb-10">
                    <h1 className="text-4xl font-bold mb-2">Good morning 👋</h1>
                    <p className="text-zinc-400">Your next call is scheduled. Keep your streak going.</p>
                </div>

                {/* Onboarding CTA — shown when user hasn&apos;t set up yet */}
                <div className="glass-card p-8 mb-8 border-indigo-500/30 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 to-transparent pointer-events-none" />
                    <div className="relative">
                        <div className="inline-flex items-center gap-2 bg-indigo-500/20 text-indigo-300 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                            🎉 Welcome to LinguaCall!
                        </div>
                        <h2 className="text-2xl font-bold mb-2">Complete your setup</h2>
                        <p className="text-zinc-400 mb-6 max-w-lg">
                            Choose your language, accent, and call schedule to get your first AI
                            coaching call.
                        </p>
                        <Link href="/onboarding" className="btn-primary inline-flex items-center gap-2">
                            Set Up My Calls
                            <Phone className="w-4 h-4" />
                        </Link>
                    </div>
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {stats.map((stat) => (
                        <div key={stat.label} className="glass-card p-5">
                            <p className="text-zinc-500 text-xs uppercase tracking-wider mb-2">{stat.label}</p>
                            <p className="text-3xl font-bold">{stat.value}</p>
                        </div>
                    ))}
                </div>

                {/* Quick nav cards */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {navCards.map((card) => (
                        <Link
                            key={card.href}
                            href={card.href}
                            className="glass-card p-5 hover:border-indigo-500/30 transition-all duration-200 group block"
                        >
                            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center mb-3 group-hover:bg-indigo-500/30 transition-colors">
                                <card.icon className="w-5 h-5 text-indigo-400" />
                            </div>
                            <p className="font-medium">{card.title}</p>
                            <p className="text-zinc-500 text-sm mt-1">{card.description}</p>
                        </Link>
                    ))}
                </div>
            </main>
        </div>
    );
}

const stats = [
    { label: "Total Calls", value: "0" },
    { label: "Avg Score", value: "—" },
    { label: "Words Learned", value: "0" },
    { label: "Day Streak", value: "0 🔥" },
];

const navCards = [
    { href: "/onboarding", icon: Settings, title: "Onboarding", description: "Choose language & schedule" },
    { href: "/schedule", icon: Calendar, title: "Schedule", description: "Manage call times" },
    { href: "/progress", icon: BarChart3, title: "Progress", description: "Score history & charts" },
    { href: "/vocabulary", icon: BookOpen, title: "Vocabulary", description: "Words from your calls" },
];
