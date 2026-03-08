import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function DashboardPage() {
    const { userId } = await auth();
    if (!userId) redirect("/sign-in");

    return (
        <div
            style={{
                minHeight: "100vh",
                backgroundColor: "var(--midnight, #1A1208)",
                color: "var(--cream, #F5EDD8)",
            }}
        >
            {/* Navbar */}
            <header
                style={{
                    backgroundColor: "var(--midnight, #1A1208)",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                    padding: "0 48px",
                    height: "64px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                {/* Logo — text only, no icon */}
                <span
                    style={{
                        fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                        fontWeight: 700,
                        fontSize: "22px",
                    }}
                >
                    <span style={{ color: "var(--cream, #F5EDD8)" }}>Lingua</span>
                    <span style={{ color: "var(--coral, #E8673A)" }}>Call</span>
                </span>

                {/* Nav — Dashboard only until other pages exist */}
                <nav style={{ display: "flex", alignItems: "center", gap: "24px" }}>
                    <Link
                        href="/dashboard"
                        style={{
                            color: "var(--coral, #E8673A)",
                            fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                            fontSize: "14px",
                            fontWeight: 500,
                            textDecoration: "none",
                        }}
                    >
                        Dashboard
                    </Link>
                </nav>
            </header>

            {/* Main content */}
            <main style={{ maxWidth: "1024px", margin: "0 auto", padding: "48px 24px" }}>

                {/* Greeting */}
                <div style={{ marginBottom: "40px" }}>
                    <h1
                        style={{
                            fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                            fontWeight: 700,
                            fontSize: "40px",
                            color: "var(--cream, #F5EDD8)",
                            marginBottom: "8px",
                        }}
                    >
                        Good morning 👋
                    </h1>
                    <p
                        style={{
                            fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                            color: "var(--text-dim, #9A8A72)",
                            fontSize: "15px",
                        }}
                    >
                        Your next call is scheduled. Keep your streak going.
                    </p>
                </div>

                {/* Onboarding CTA card */}
                <div
                    style={{
                        backgroundColor: "var(--surface, #2C2015)",
                        border: "1px solid rgba(255,255,255,0.06)",
                        borderRadius: "8px",
                        padding: "32px",
                        marginBottom: "32px",
                    }}
                >
                    {/* Badge */}
                    <div
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "6px",
                            backgroundColor: "rgba(232,103,58,0.12)",
                            color: "var(--coral, #E8673A)",
                            border: "1px solid rgba(232,103,58,0.25)",
                            borderRadius: "100px",
                            fontFamily: "var(--font-dm-mono), 'DM Mono', monospace",
                            fontSize: "12px",
                            padding: "4px 12px",
                            marginBottom: "16px",
                        }}
                    >
                        🎉 Welcome to LinguaCall!
                    </div>

                    {/* Heading */}
                    <h2
                        style={{
                            fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                            fontWeight: 700,
                            fontSize: "24px",
                            color: "var(--cream, #F5EDD8)",
                            marginBottom: "8px",
                        }}
                    >
                        Complete your setup
                    </h2>

                    {/* Subtext */}
                    <p
                        style={{
                            fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                            color: "var(--text-dim, #9A8A72)",
                            fontSize: "15px",
                            marginBottom: "24px",
                            maxWidth: "480px",
                        }}
                    >
                        Choose your language, accent, and call schedule to get your first AI
                        coaching call.
                    </p>

                    {/* CTA button */}
                    <Link
                        href="/onboarding"
                        style={{
                            display: "inline-block",
                            backgroundColor: "var(--coral, #E8673A)",
                            color: "#ffffff",
                            fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                            fontWeight: 500,
                            fontSize: "15px",
                            padding: "14px 28px",
                            borderRadius: "4px",
                            textDecoration: "none",
                        }}
                    >
                        Set Up My Calls →
                    </Link>
                </div>

                {/* Stats grid */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr)",
                        gap: "2px",
                        marginBottom: "32px",
                    }}
                >
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            style={{
                                backgroundColor: "var(--surface, #2C2015)",
                                border: "1px solid rgba(255,255,255,0.06)",
                                borderRadius: "8px",
                                padding: "20px",
                            }}
                        >
                            <p
                                style={{
                                    fontFamily: "var(--font-dm-mono), 'DM Mono', monospace",
                                    fontSize: "11px",
                                    color: "var(--text-dim, #9A8A72)",
                                    textTransform: "uppercase",
                                    letterSpacing: "0.08em",
                                    marginBottom: "8px",
                                }}
                            >
                                {stat.label}
                            </p>
                            <p
                                style={{
                                    fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                                    fontSize: "28px",
                                    fontWeight: 700,
                                    color: "var(--cream, #F5EDD8)",
                                }}
                            >
                                {stat.value}
                            </p>
                        </div>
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

