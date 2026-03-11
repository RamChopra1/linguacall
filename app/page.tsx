import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import CustomCursor from "@/components/landing/CustomCursor";
import PhoneMockup from "@/components/landing/PhoneMockup";
import LanguageScroll from "@/components/landing/LanguageScroll";
import Navbar from "@/components/layout/Navbar";

/* ── MAIN PAGE ────────────────────────────────────────────────── */
export default async function LandingPage() {
    const { userId } = await auth();
    const isSignedIn = !!userId;

    return (
        <div style={{ background: "#1A1208", color: "#F0E6CC", minHeight: "100vh", overflowX: "hidden" }}>
            <CustomCursor />
            <Navbar />

            {/* ── HERO ─────────────────────────────────────────────── */}
            <section
                style={{
                    minHeight: "100vh",
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    alignItems: "center",
                    padding: "0 60px",
                    paddingTop: 100,
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                {/* background gradient */}
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        zIndex: 0,
                        background: `
              radial-gradient(ellipse 60% 70% at 70% 50%, rgba(232,103,58,0.08) 0%, transparent 70%),
              radial-gradient(ellipse 40% 40% at 20% 80%, rgba(201,151,58,0.06) 0%, transparent 60%),
              radial-gradient(ellipse 80% 60% at 50% 0%, rgba(122,158,126,0.04) 0%, transparent 60%)
            `,
                        pointerEvents: "none",
                    }}
                />

                {/* LEFT */}
                <div style={{ position: "relative", zIndex: 1, paddingRight: 60 }}>
                    {/* eyebrow */}
                    <div
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 8,
                            background: "rgba(232,103,58,0.12)",
                            border: "1px solid rgba(232,103,58,0.25)",
                            borderRadius: 100,
                            padding: "6px 16px",
                            fontSize: 12,
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            color: "#E8673A",
                            fontFamily: "var(--font-dm-mono, monospace)",
                            marginBottom: 32,
                            animation: "fadeUp 0.8s ease both",
                        }}
                    >
                        <div
                            style={{
                                width: 6,
                                height: 6,
                                borderRadius: "50%",
                                background: "#E8673A",
                                animation: "pulse 2s ease infinite",
                            }}
                        />
                        AI-powered speaking coach
                    </div>

                    {/* H1 */}
                    <h1
                        style={{
                            fontFamily: "var(--font-playfair, serif)",
                            fontSize: "clamp(48px, 5.5vw, 78px)",
                            fontWeight: 900,
                            lineHeight: 1.05,
                            letterSpacing: "-0.02em",
                            color: "#F5EDD8",
                            marginBottom: 28,
                            animation: "fadeUp 0.8s 0.1s ease both",
                        }}
                    >
                        The AI that
                        <br />
                        <em style={{ fontStyle: "italic", color: "#E8673A" }}>calls you</em> to
                        <br />
                        <span style={{ color: "#C9B99A" }}>speak fluently.</span>
                    </h1>

                    {/* subtext */}
                    <p
                        style={{
                            fontSize: 18,
                            lineHeight: 1.7,
                            color: "#9A8A72",
                            maxWidth: 460,
                            marginBottom: 48,
                            animation: "fadeUp 0.8s 0.2s ease both",
                        }}
                    >
                        Book a time slot. We ring your phone.{" "}
                        <strong style={{ color: "#F5EDD8", fontWeight: 500 }}>
                            A native-accent AI coach
                        </strong>{" "}
                        talks with you for 20 minutes — then sends a full report of your
                        progress.
                    </p>

                    {/* CTAs */}
                    <div
                        style={{
                            display: "flex",
                            gap: 16,
                            alignItems: "center",
                            animation: "fadeUp 0.8s 0.3s ease both",
                        }}
                    >
                        {!isSignedIn ? (
                            <Link href="/sign-up" className="btn-primary">
                                Book Your First Call <span>→</span>
                            </Link>
                        ) : (
                            <Link href="/dashboard" className="btn-primary">
                                Go to Dashboard <span>→</span>
                            </Link>
                        )}
                        <a href="#how" className="btn-ghost">
                            See how it works
                        </a>
                    </div>

                    {/* stats */}
                    <div
                        style={{
                            display: "flex",
                            gap: 48,
                            marginTop: 64,
                            animation: "fadeUp 0.8s 0.4s ease both",
                        }}
                    >
                        {[
                            { num: "12+", label: "Languages" },
                            { num: "20min", label: "Per session" },
                            { num: "$19", label: "Per month" },
                        ].map((s) => (
                            <div key={s.label}>
                                <div
                                    style={{
                                        fontFamily: "var(--font-playfair, serif)",
                                        fontSize: 32,
                                        fontWeight: 700,
                                        color: "#F5EDD8",
                                    }}
                                >
                                    {s.num}
                                </div>
                                <div
                                    style={{
                                        fontSize: 13,
                                        color: "#9A8A72",
                                        marginTop: 2,
                                        letterSpacing: "0.04em",
                                    }}
                                >
                                    {s.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* RIGHT — phone */}
                <div
                    style={{
                        position: "relative",
                        zIndex: 1,
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        animation: "fadeUp 0.8s 0.2s ease both",
                    }}
                >
                    <PhoneMockup />
                </div>
            </section>

            {/* ── HOW IT WORKS ─────────────────────────────────────── */}
            <section
                id="how"
                style={{ padding: "120px 60px", position: "relative" }}
            >
                <div className="section-tag">{"// How it works"}</div>
                <h2 className="section-title">
                    Four steps to <em>fluency</em>
                </h2>
                <p className="section-sub" style={{ marginBottom: 64 }}>
                    No app to open. No tutor to schedule. Just pick a time and your
                    phone rings.
                </p>

                {/* steps */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 2 }}>
                    {[
                        { num: "01", icon: "🌍", title: "Pick your language", desc: "Choose from 12 languages and select the exact accent you want to master — Parisian French, Mexican Spanish, and more." },
                        { num: "02", icon: "📅", title: "Book your slot", desc: "Set a recurring time that fits your routine. Monday mornings, lunch breaks, evening commutes — your call arrives like clockwork." },
                        { num: "03", icon: "📞", title: "We call you", desc: "At your booked time, your phone rings. Pick up and have a natural 20-minute conversation with your AI native coach." },
                        { num: "04", icon: "📊", title: "See your report", desc: "After every call, get a full breakdown — pronunciation score, grammar corrections, new words learned, and personalised advice." },
                    ].map((step, i, arr) => (
                        <div
                            key={step.num}
                            style={{
                                background: "#2C2015",
                                padding: "40px 32px",
                                position: "relative",
                                overflow: "hidden",
                                borderRadius: i === 0 ? "12px 0 0 12px" : i === arr.length - 1 ? "0 12px 12px 0" : 0,
                                transition: "background 0.3s",
                            }}
                        >
                            <div
                                style={{
                                    fontFamily: "var(--font-playfair, serif)",
                                    fontSize: 64,
                                    fontWeight: 900,
                                    color: "rgba(232,103,58,0.1)",
                                    lineHeight: 1,
                                    marginBottom: 24,
                                }}
                            >
                                {step.num}
                            </div>
                            <div style={{ fontSize: 28, marginBottom: 20 }}>{step.icon}</div>
                            <div
                                style={{
                                    fontFamily: "var(--font-playfair, serif)",
                                    fontSize: 20,
                                    fontWeight: 700,
                                    color: "#F5EDD8",
                                    marginBottom: 12,
                                }}
                            >
                                {step.title}
                            </div>
                            <div style={{ fontSize: 14, lineHeight: 1.7, color: "#9A8A72" }}>
                                {step.desc}
                            </div>
                            {i < arr.length - 1 && (
                                <div
                                    style={{
                                        position: "absolute",
                                        right: -14,
                                        top: "50%",
                                        transform: "translateY(-50%)",
                                        color: "#E8673A",
                                        fontSize: 20,
                                        zIndex: 10,
                                    }}
                                >
                                    →
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            {/* ── LANGUAGE SCROLL ──────────────────────────────────── */}
            <LanguageScroll />

            {/* ── FEATURES ─────────────────────────────────────────── */}
            <section id="features" style={{ padding: "120px 60px" }}>
                <div className="section-tag">{"// Features"}</div>
                <h2 className="section-title">
                    Built for <em>real</em> progress
                </h2>
                <p className="section-sub" style={{ marginBottom: 64 }}>
                    Everything designed around the one thing most language apps ignore —
                    actually speaking.
                </p>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 2,
                    }}
                >
                    {[
                        {
                            icon: "📞",
                            title: "We call you",
                            desc: "No app to open, no session to book. Your AI coach calls your phone at the time you set — every single day if you want.",
                            featured: true,
                            tag: "Core feature",
                            radius: "12px 0 0 0",
                        },
                        {
                            icon: "🎙️",
                            title: "Native accents",
                            desc: "Every coach is trained on native speech patterns. Parisian French sounds different from Quebec French — we know the difference.",
                            featured: false,
                            radius: "0 12px 0 0",
                        },
                        {
                            icon: "🧠",
                            title: "Adapts to you",
                            desc: "The AI knows your level and your history. Beginners get simple vocabulary. Advanced learners get idioms, slang, and cultural nuance.",
                            featured: false,
                            radius: "0 0 0 12px",
                        },
                        {
                            icon: "📊",
                            title: "Post-call reports",
                            desc: "After every call: pronunciation score, exact corrections with explanations, new words to review, and a personal feedback paragraph.",
                            featured: false,
                            radius: "0 0 12px 0",
                        },
                    ].map((f) => (
                        <div
                            key={f.title}
                            style={{
                                background: f.featured
                                    ? "linear-gradient(135deg, rgba(232,103,58,0.15) 0%, rgba(201,151,58,0.08) 100%)"
                                    : "#2C2015",
                                border: f.featured ? "1px solid rgba(232,103,58,0.25)" : "none",
                                borderRadius: f.radius,
                                padding: 48,
                                transition: "background 0.3s",
                                position: "relative",
                                overflow: "hidden",
                            }}
                        >
                            <div
                                style={{
                                    width: 52,
                                    height: 52,
                                    background: "rgba(232,103,58,0.12)",
                                    border: "1px solid rgba(232,103,58,0.2)",
                                    borderRadius: 12,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: 22,
                                    marginBottom: 24,
                                }}
                            >
                                {f.icon}
                            </div>
                            <div
                                style={{
                                    fontFamily: "var(--font-playfair, serif)",
                                    fontSize: 22,
                                    fontWeight: 700,
                                    color: "#F5EDD8",
                                    marginBottom: 12,
                                }}
                            >
                                {f.title}
                            </div>
                            <div style={{ fontSize: 15, lineHeight: 1.7, color: "#9A8A72" }}>
                                {f.desc}
                            </div>
                            {f.tag && (
                                <span
                                    style={{
                                        display: "inline-block",
                                        marginTop: 20,
                                        background: "rgba(201,151,58,0.12)",
                                        border: "1px solid rgba(201,151,58,0.25)",
                                        borderRadius: 100,
                                        padding: "4px 12px",
                                        fontSize: 11,
                                        letterSpacing: "0.08em",
                                        textTransform: "uppercase",
                                        color: "#E8B84B",
                                        fontFamily: "var(--font-dm-mono, monospace)",
                                    }}
                                >
                                    {f.tag}
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            {/* ── REPORT PREVIEW ───────────────────────────────────── */}
            <section
                style={{
                    padding: "120px 60px",
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 80,
                    alignItems: "center",
                }}
            >
                <div>
                    <div className="section-tag">{"// Post-call report"}</div>
                    <h2 className="section-title">
                        Know exactly
                        <br />
                        where to <em>improve</em>
                    </h2>
                    <p className="section-sub" style={{ marginBottom: 36 }}>
                        After every call you get a full breakdown sent to your dashboard —
                        no guessing, no vague feedback.
                    </p>
                    <Link href="/sign-up" className="btn-primary">
                        See a sample report →
                    </Link>
                </div>

                {/* report card */}
                <div
                    style={{
                        background: "#2C2015",
                        borderRadius: 16,
                        border: "1px solid rgba(255,255,255,0.06)",
                        overflow: "hidden",
                        boxShadow: "0 40px 80px rgba(0,0,0,0.4)",
                    }}
                >
                    {/* header */}
                    <div
                        style={{
                            padding: "20px 24px",
                            borderBottom: "1px solid rgba(255,255,255,0.06)",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                        }}
                    >
                        <div
                            style={{
                                fontFamily: "var(--font-playfair, serif)",
                                fontSize: 16,
                                fontWeight: 700,
                                color: "#F5EDD8",
                            }}
                        >
                            Call with Sofia · Spanish
                        </div>
                        <div
                            style={{
                                fontSize: 12,
                                color: "#9A8A72",
                                fontFamily: "var(--font-dm-mono, monospace)",
                            }}
                        >
                            Today · 21 min
                        </div>
                    </div>

                    {/* scores */}
                    <div
                        style={{
                            padding: 24,
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: 12,
                        }}
                    >
                        {[
                            { label: "Overall", value: 82, good: true },
                            { label: "Pronunciation", value: 74, good: false },
                            { label: "Vocabulary", value: 88, good: true },
                            { label: "Fluency", value: 71, good: false },
                        ].map((sc) => (
                            <div
                                key={sc.label}
                                style={{
                                    background: "#231A0E",
                                    borderRadius: 10,
                                    padding: 16,
                                }}
                            >
                                <div
                                    style={{
                                        fontSize: 11,
                                        color: "#9A8A72",
                                        letterSpacing: "0.06em",
                                        textTransform: "uppercase",
                                        marginBottom: 8,
                                    }}
                                >
                                    {sc.label}
                                </div>
                                <div
                                    style={{
                                        fontFamily: "var(--font-playfair, serif)",
                                        fontSize: 28,
                                        fontWeight: 700,
                                        color: sc.good ? "#7A9E7E" : "#F5EDD8",
                                    }}
                                >
                                    {sc.value}
                                </div>
                                <div
                                    style={{
                                        height: 3,
                                        background: "rgba(255,255,255,0.06)",
                                        borderRadius: 2,
                                        marginTop: 8,
                                        overflow: "hidden",
                                    }}
                                >
                                    <div
                                        style={{
                                            height: "100%",
                                            width: `${sc.value}%`,
                                            background: sc.good
                                                ? "linear-gradient(90deg, #7A9E7E, #A8D5AC)"
                                                : "linear-gradient(90deg, #E8673A, #C9973A)",
                                            borderRadius: 2,
                                            animation: "fillBar 1.5s ease both",
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* corrections */}
                    <div style={{ padding: "0 24px 24px" }}>
                        <div
                            style={{
                                fontSize: 11,
                                textTransform: "uppercase",
                                letterSpacing: "0.1em",
                                color: "#9A8A72",
                                marginBottom: 12,
                                fontFamily: "var(--font-dm-mono, monospace)",
                            }}
                        >
                            Corrections
                        </div>
                        {[
                            {
                                wrong: '"Yo soy muy bien"',
                                right: '"Yo estoy muy bien"',
                                note: "Use estar for temporary states, not ser.",
                            },
                            {
                                wrong: '"Fui al mercado ayer mañana"',
                                right: '"Fui al mercado ayer por la mañana"',
                                note: 'Time of day needs "por la" in Spanish.',
                            },
                        ].map((c, i, arr) => (
                            <div
                                key={i}
                                style={{
                                    padding: "12px 0",
                                    borderBottom:
                                        i < arr.length - 1
                                            ? "1px solid rgba(255,255,255,0.04)"
                                            : "none",
                                }}
                            >
                                <div
                                    style={{
                                        fontSize: 13,
                                        color: "#E84040",
                                        textDecoration: "line-through",
                                        marginBottom: 4,
                                        fontFamily: "var(--font-dm-mono, monospace)",
                                    }}
                                >
                                    {c.wrong}
                                </div>
                                <div
                                    style={{
                                        fontSize: 13,
                                        color: "#7A9E7E",
                                        fontFamily: "var(--font-dm-mono, monospace)",
                                    }}
                                >
                                    {c.right}
                                </div>
                                <div
                                    style={{
                                        fontSize: 12,
                                        color: "#9A8A72",
                                        marginTop: 4,
                                    }}
                                >
                                    {c.note}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── PRICING ──────────────────────────────────────────── */}
            <section id="pricing" style={{ padding: "120px 60px" }}>
                <div style={{ textAlign: "center", marginBottom: 64 }}>
                    <div className="section-tag" style={{ textAlign: "center" }}>
                        {"// Pricing"}
                    </div>
                    <h2 className="section-title" style={{ textAlign: "center" }}>
                        Simple, honest <em>pricing</em>
                    </h2>
                    <p
                        className="section-sub"
                        style={{ margin: "0 auto", textAlign: "center" }}
                    >
                        Less than one coffee per week. Cancel anytime.
                    </p>
                </div>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 2,
                        maxWidth: 800,
                        margin: "0 auto",
                    }}
                >
                    {/* Free */}
                    <div
                        style={{
                            background: "#2C2015",
                            padding: "48px 40px",
                            borderRadius: "12px 0 0 12px",
                            position: "relative",
                            overflow: "hidden",
                        }}
                    >
                        <div
                            style={{
                                display: "inline-block",
                                marginBottom: 24,
                                background: "rgba(232,103,58,0.15)",
                                border: "1px solid rgba(232,103,58,0.25)",
                                borderRadius: 100,
                                padding: "4px 14px",
                                fontSize: 11,
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                                color: "#E8673A",
                                fontFamily: "var(--font-dm-mono, monospace)",
                            }}
                        >
                            Free
                        </div>
                        <div
                            style={{
                                fontFamily: "var(--font-playfair, serif)",
                                fontSize: 56,
                                fontWeight: 900,
                                color: "#F5EDD8",
                                lineHeight: 1,
                                marginBottom: 8,
                            }}
                        >
                            <sup style={{ fontSize: 24, verticalAlign: "super" }}>$</sup>0
                        </div>
                        <div style={{ fontSize: 14, color: "#9A8A72", marginBottom: 32 }}>
                            forever
                        </div>
                        <ul style={{ listStyle: "none", marginBottom: 36 }}>
                            {[
                                { text: "1 call per week", active: true },
                                { text: "15 minutes per call", active: true },
                                { text: "Basic score report", active: true },
                                { text: "Full corrections log", active: false },
                                { text: "Personal word list", active: false },
                                { text: "Call history", active: false },
                            ].map((item) => (
                                <li
                                    key={item.text}
                                    style={{
                                        padding: "10px 0",
                                        borderBottom: "1px solid rgba(255,255,255,0.04)",
                                        fontSize: 14,
                                        color: item.active ? "#9A8A72" : "rgba(255,255,255,0.2)",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 10,
                                    }}
                                >
                                    <span
                                        style={{
                                            color: item.active ? "#E8673A" : "rgba(255,255,255,0.15)",
                                            fontWeight: 700,
                                        }}
                                    >
                                        {item.active ? "✓" : "×"}
                                    </span>
                                    {item.text}
                                </li>
                            ))}
                        </ul>
                        <Link href="/sign-up" className="btn-ghost" style={{ width: "100%", justifyContent: "center", border: "1px solid rgba(255,255,255,0.15)" }}>
                            Start Free
                        </Link>
                    </div>

                    {/* Pro */}
                    <div
                        style={{
                            background:
                                "linear-gradient(160deg, rgba(232,103,58,0.2) 0%, rgba(201,151,58,0.1) 100%)",
                            border: "1px solid rgba(232,103,58,0.3)",
                            borderRadius: "0 12px 12px 0",
                            padding: "48px 40px",
                            position: "relative",
                            overflow: "hidden",
                        }}
                    >
                        <div
                            style={{
                                display: "inline-block",
                                marginBottom: 24,
                                background: "rgba(232,103,58,0.15)",
                                border: "1px solid rgba(232,103,58,0.25)",
                                borderRadius: 100,
                                padding: "4px 14px",
                                fontSize: 11,
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                                color: "#E8673A",
                                fontFamily: "var(--font-dm-mono, monospace)",
                            }}
                        >
                            Pro
                        </div>
                        <div
                            style={{
                                fontFamily: "var(--font-playfair, serif)",
                                fontSize: 56,
                                fontWeight: 900,
                                color: "#F5EDD8",
                                lineHeight: 1,
                                marginBottom: 8,
                            }}
                        >
                            <sup style={{ fontSize: 24, verticalAlign: "super" }}>$</sup>19
                            <span style={{ fontSize: 24 }}>.99</span>
                        </div>
                        <div style={{ fontSize: 14, color: "#9A8A72", marginBottom: 32 }}>
                            per month
                        </div>
                        <ul style={{ listStyle: "none", marginBottom: 36 }}>
                            {[
                                "8 calls per month",
                                "30 minutes per call",
                                "Full analysis report",
                                "Corrections log",
                                "Personal word list",
                                "Full call history",
                            ].map((item) => (
                                <li
                                    key={item}
                                    style={{
                                        padding: "10px 0",
                                        borderBottom: "1px solid rgba(255,255,255,0.04)",
                                        fontSize: 14,
                                        color: "#9A8A72",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 10,
                                        justifyContent: "center",
                                    }}
                                >
                                    <span style={{ color: "#E8673A", fontWeight: 700 }}>✓</span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <Link href="/sign-up" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                            Start Pro — $19.99/mo
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── FOOTER CTA ───────────────────────────────────────── */}
            <section
                style={{
                    padding: "120px 60px",
                    textAlign: "center",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        zIndex: 0,
                        background:
                            "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(232,103,58,0.08) 0%, transparent 70%)",
                        pointerEvents: "none",
                    }}
                />
                <h2
                    style={{
                        fontFamily: "var(--font-playfair, serif)",
                        fontSize: "clamp(42px, 5vw, 72px)",
                        fontWeight: 900,
                        lineHeight: 1.05,
                        letterSpacing: "-0.02em",
                        color: "#F5EDD8",
                        marginBottom: 24,
                        position: "relative",
                        zIndex: 1,
                    }}
                >
                    Your phone is about
                    <br />
                    to <em style={{ fontStyle: "italic", color: "#E8673A" }}>teach you</em>{" "}
                    a language.
                </h2>
                <p
                    style={{
                        fontSize: 18,
                        color: "#9A8A72",
                        marginBottom: 48,
                        position: "relative",
                        zIndex: 1,
                    }}
                >
                    Book your first call. It&apos;s free.
                </p>
                <Link
                    href="/sign-up"
                    className="btn-primary"
                    style={{ fontSize: 17, padding: "18px 48px", position: "relative", zIndex: 1 }}
                >
                    Book My First Call →
                </Link>
            </section>

            {/* ── FOOTER ───────────────────────────────────────────── */}
            <footer
                style={{
                    padding: "40px 60px",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <div
                    style={{
                        fontFamily: "var(--font-playfair, serif)",
                        fontSize: 18,
                        fontWeight: 700,
                        color: "#C9B99A",
                    }}
                >
                    Lingua<span style={{ color: "#E8673A" }}>Call</span>
                </div>
                <div style={{ fontSize: 13, color: "#9A8A72" }}>
                    © 2026 LinguaCall. All rights reserved.
                </div>
            </footer>
        </div>
    );
}
