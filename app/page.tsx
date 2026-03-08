"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

/* ── CALL TIMER HOOK ──────────────────────────────────────────── */
function useCallTimer(initialSecs: number) {
    const [secs, setSecs] = useState(initialSecs);
    useEffect(() => {
        const id = setInterval(() => setSecs((s) => s + 1), 1000);
        return () => clearInterval(id);
    }, []);
    const m = Math.floor(secs / 60).toString().padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
}

/* ── CUSTOM CURSOR ────────────────────────────────────────────── */
function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    const pos = useRef({ mx: 0, my: 0, rx: 0, ry: 0 });

    useEffect(() => {
        const onMove = (e: MouseEvent) => {
            pos.current.mx = e.clientX;
            pos.current.my = e.clientY;
            if (cursorRef.current) {
                cursorRef.current.style.left = e.clientX + "px";
                cursorRef.current.style.top = e.clientY + "px";
            }
        };
        document.addEventListener("mousemove", onMove);

        let raf: number;
        const animate = () => {
            pos.current.rx += (pos.current.mx - pos.current.rx) * 0.12;
            pos.current.ry += (pos.current.my - pos.current.ry) * 0.12;
            if (ringRef.current) {
                ringRef.current.style.left = pos.current.rx + "px";
                ringRef.current.style.top = pos.current.ry + "px";
            }
            raf = requestAnimationFrame(animate);
        };
        animate();

        const grow = () => {
            if (!cursorRef.current || !ringRef.current) return;
            cursorRef.current.style.transform = "translate(-50%,-50%) scale(2)";
            ringRef.current.style.transform = "translate(-50%,-50%) scale(1.5)";
            ringRef.current.style.borderColor = "rgba(232,103,58,0.6)";
        };
        const shrink = () => {
            if (!cursorRef.current || !ringRef.current) return;
            cursorRef.current.style.transform = "translate(-50%,-50%) scale(1)";
            ringRef.current.style.transform = "translate(-50%,-50%) scale(1)";
            ringRef.current.style.borderColor = "rgba(232,103,58,0.4)";
        };
        document.querySelectorAll("a, button").forEach((el) => {
            el.addEventListener("mouseenter", grow);
            el.addEventListener("mouseleave", shrink);
        });

        return () => {
            document.removeEventListener("mousemove", onMove);
            cancelAnimationFrame(raf);
        };
    }, []);

    return (
        <>
            <div ref={cursorRef} className="cursor" />
            <div ref={ringRef} className="cursor-ring" />
        </>
    );
}

/* ── PHONE MOCKUP ─────────────────────────────────────────────── */
function PhoneMockup() {
    const timer = useCallTimer(522);
    return (
        <div style={{ position: "relative", width: 280, height: 560 }}>
            {/* glow */}
            <div
                style={{
                    position: "absolute",
                    inset: -60,
                    background:
                        "radial-gradient(ellipse at center, rgba(232,103,58,0.2) 0%, transparent 65%)",
                    borderRadius: "50%",
                    animation: "glowPulse 3s ease infinite",
                }}
            />
            {/* rings */}
            {[320, 440, 560].map((sz, i) => (
                <div
                    key={sz}
                    style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        width: sz,
                        height: sz,
                        borderRadius: "50%",
                        border: "1px solid rgba(232,103,58,0.2)",
                        animation: `ringExpand 3s ease infinite`,
                        animationDelay: `${i * 0.8}s`,
                    }}
                />
            ))}

            {/* phone body */}
            <div
                style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    width: 260,
                    height: 520,
                    background: "linear-gradient(160deg, #2C2015 0%, #1A1208 100%)",
                    borderRadius: 36,
                    border: "1px solid rgba(232,103,58,0.3)",
                    boxShadow:
                        "0 0 0 1px rgba(232,103,58,0.1), 0 40px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)",
                    overflow: "hidden",
                    animation: "phoneFloat 4s ease-in-out infinite",
                }}
            >
                {/* notch */}
                <div
                    style={{
                        position: "absolute",
                        top: 12,
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: 80,
                        height: 24,
                        background: "#1A1208",
                        borderRadius: "0 0 16px 16px",
                        zIndex: 10,
                    }}
                />
                {/* screen */}
                <div
                    style={{
                        position: "absolute",
                        inset: 12,
                        background: "linear-gradient(160deg, #231A0E 0%, #1A1208 100%)",
                        borderRadius: 26,
                        overflow: "hidden",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 16,
                    }}
                >
                    {/* incoming call badge */}
                    <div
                        style={{
                            background: "rgba(232,103,58,0.15)",
                            border: "1px solid rgba(232,103,58,0.3)",
                            borderRadius: 100,
                            padding: "6px 16px",
                            fontSize: 11,
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            color: "#E8673A",
                            fontFamily: "var(--font-dm-mono, monospace)",
                        }}
                    >
                        ● Incoming Call
                    </div>

                    {/* avatar */}
                    <div
                        style={{
                            width: 72,
                            height: 72,
                            borderRadius: "50%",
                            background:
                                "linear-gradient(135deg, #E8673A 0%, #C9973A 100%)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 28,
                            animation: "avatarPulse 2s ease infinite",
                        }}
                    >
                        🌍
                    </div>

                    {/* caller info */}
                    <div style={{ textAlign: "center" }}>
                        <div
                            style={{
                                fontFamily: "var(--font-playfair, serif)",
                                fontSize: 18,
                                fontWeight: 700,
                                color: "#F5EDD8",
                            }}
                        >
                            Sofia
                        </div>
                        <div
                            style={{
                                fontSize: 12,
                                color: "#9A8A72",
                                marginTop: 2,
                            }}
                        >
                            Native Spanish · Mexico City
                        </div>
                    </div>

                    {/* waveform */}
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 3,
                            height: 36,
                        }}
                    >
                        {[8, 20, 32, 24, 36, 20, 28, 12, 24, 16].map((h, i) => (
                            <div
                                key={i}
                                style={{
                                    width: 3,
                                    height: h,
                                    borderRadius: 3,
                                    background: "#E8673A",
                                    animation: "waveAnim 1.2s ease infinite",
                                    animationDelay: `${i * 0.1}s`,
                                }}
                            />
                        ))}
                    </div>

                    {/* timer */}
                    <div
                        style={{
                            fontFamily: "var(--font-dm-mono, monospace)",
                            fontSize: 13,
                            color: "#9A8A72",
                            letterSpacing: "0.08em",
                        }}
                    >
                        {timer}
                    </div>

                    {/* call action buttons */}
                    <div style={{ display: "flex", gap: 20, marginTop: 8 }}>
                        <div
                            style={{
                                width: 48,
                                height: 48,
                                borderRadius: "50%",
                                background: "rgba(255,255,255,0.1)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: 18,
                            }}
                        >
                            🔇
                        </div>
                        <div
                            style={{
                                width: 48,
                                height: 48,
                                borderRadius: "50%",
                                background: "#E84040",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: 18,
                            }}
                        >
                            📵
                        </div>
                    </div>
                </div>
            </div>

            {/* speech bubble 1 — right */}
            <div
                style={{
                    position: "absolute",
                    top: "10%",
                    right: -180,
                    background: "#2C2015",
                    border: "1px solid rgba(201,151,58,0.2)",
                    borderRadius: 12,
                    padding: "12px 16px",
                    fontSize: 12,
                    lineHeight: 1.5,
                    color: "#9A8A72",
                    maxWidth: 160,
                    animation: "bubbleFloat 4s ease-in-out infinite",
                }}
            >
                <span
                    style={{
                        fontFamily: "var(--font-playfair, serif)",
                        fontStyle: "italic",
                        color: "#E8B84B",
                        fontSize: 14,
                        fontWeight: 700,
                        display: "block",
                        marginBottom: 2,
                    }}
                >
                    &ldquo;¿Cómo estuvo tu día?&rdquo;
                </span>
                How was your day?
            </div>

            {/* speech bubble 2 — left */}
            <div
                style={{
                    position: "absolute",
                    bottom: "20%",
                    left: -195,
                    background: "#2C2015",
                    border: "1px solid rgba(201,151,58,0.2)",
                    borderRadius: 12,
                    padding: "12px 16px",
                    fontSize: 12,
                    lineHeight: 1.5,
                    color: "#9A8A72",
                    maxWidth: 175,
                    animation: "bubbleFloat 4s ease-in-out infinite",
                    animationDelay: "2s",
                }}
            >
                <span
                    style={{
                        fontFamily: "var(--font-playfair, serif)",
                        fontStyle: "italic",
                        color: "#E8B84B",
                        fontSize: 14,
                        fontWeight: 700,
                        display: "block",
                        marginBottom: 2,
                    }}
                >
                    &ldquo;Muy bien, gracias&rdquo;
                </span>
                Very good, thanks
            </div>
        </div>
    );
}

/* ── LANGUAGES ────────────────────────────────────────────────── */
const LANGUAGES = [
    { flag: "🇫🇷", name: "French", accent: "Parisian" },
    { flag: "🇲🇽", name: "Spanish", accent: "Mexican" },
    { flag: "🇩🇪", name: "German", accent: "Berliner" },
    { flag: "🇯🇵", name: "Japanese", accent: "Tokyo" },
    { flag: "🇧🇷", name: "Portuguese", accent: "Brazilian" },
    { flag: "🇨🇳", name: "Mandarin", accent: "Beijing" },
    { flag: "🇮🇹", name: "Italian", accent: "Roman" },
    { flag: "🇰🇷", name: "Korean", accent: "Seoul" },
    { flag: "🇬🇧", name: "English", accent: "London" },
    { flag: "🇦🇪", name: "Arabic", accent: "Gulf" },
    { flag: "🇮🇳", name: "Hindi", accent: "Mumbai" },
    { flag: "🇳🇱", name: "Dutch", accent: "Amsterdam" },
];

/* ── MAIN PAGE ────────────────────────────────────────────────── */
export default function LandingPage() {
    return (
        <div style={{ background: "#1A1208", color: "#F0E6CC", minHeight: "100vh", overflowX: "hidden" }}>
            <CustomCursor />

            {/* ── NAV ─────────────────────────────────────────────── */}
            <nav
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 100,
                    padding: "24px 60px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    background: "linear-gradient(to bottom, rgba(26,18,8,0.95), transparent)",
                }}
            >
                <div
                    style={{
                        fontFamily: "var(--font-playfair, serif)",
                        fontSize: 22,
                        fontWeight: 700,
                        color: "#F5EDD8",
                        letterSpacing: "-0.02em",
                    }}
                >
                    Lingua<span style={{ color: "#E8673A" }}>Call</span>
                </div>
                <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
                    <a href="#how" style={{ color: "#9A8A72", textDecoration: "none", fontSize: 14, letterSpacing: "0.04em", fontWeight: 400, transition: "color 0.2s" }}
                        onMouseEnter={e => (e.currentTarget.style.color = "#F5EDD8")}
                        onMouseLeave={e => (e.currentTarget.style.color = "#9A8A72")}>
                        How it works
                    </a>
                    <a href="#features" style={{ color: "#9A8A72", textDecoration: "none", fontSize: 14, letterSpacing: "0.04em", fontWeight: 400, transition: "color 0.2s" }}
                        onMouseEnter={e => (e.currentTarget.style.color = "#F5EDD8")}
                        onMouseLeave={e => (e.currentTarget.style.color = "#9A8A72")}>
                        Features
                    </a>
                    <a href="#pricing" style={{ color: "#9A8A72", textDecoration: "none", fontSize: 14, letterSpacing: "0.04em", fontWeight: 400, transition: "color 0.2s" }}
                        onMouseEnter={e => (e.currentTarget.style.color = "#F5EDD8")}
                        onMouseLeave={e => (e.currentTarget.style.color = "#9A8A72")}>
                        Pricing
                    </a>
                    <Link href="/sign-up"
                        style={{
                            background: "#E8673A",
                            color: "white",
                            padding: "10px 24px",
                            borderRadius: 4,
                            fontWeight: 500,
                            fontSize: 14,
                            letterSpacing: "0.02em",
                            textDecoration: "none",
                            transition: "background 0.2s",
                        }}
                        onMouseEnter={e => (e.currentTarget.style.background = "#FF7A4A")}
                        onMouseLeave={e => (e.currentTarget.style.background = "#E8673A")}>
                        Get Started Free
                    </Link>
                </div>
            </nav>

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
                        <Link href="/sign-up" className="btn-primary">
                            Book Your First Call <span>→</span>
                        </Link>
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
                <div className="section-tag">// How it works</div>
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
                            onMouseEnter={e => (e.currentTarget.style.background = "#362A1A")}
                            onMouseLeave={e => (e.currentTarget.style.background = "#2C2015")}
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
            <div style={{ background: "#2C2015", padding: "80px 0", overflow: "hidden" }}>
                <div style={{ overflow: "hidden" }}>
                    <div
                        style={{
                            display: "flex",
                            gap: 12,
                            animation: "scrollLangs 20s linear infinite",
                            width: "max-content",
                        }}
                    >
                        {[...LANGUAGES, ...LANGUAGES].map((lang, i) => (
                            <div
                                key={i}
                                style={{
                                    background: "#362A1A",
                                    border: "1px solid rgba(255,255,255,0.06)",
                                    borderRadius: 100,
                                    padding: "12px 24px",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 10,
                                    whiteSpace: "nowrap",
                                    transition: "border-color 0.2s",
                                }}
                                onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(232,103,58,0.3)")}
                                onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)")}
                            >
                                <span style={{ fontSize: 20 }}>{lang.flag}</span>
                                <span style={{ fontSize: 14, color: "#9A8A72" }}>{lang.name}</span>
                                <span
                                    style={{
                                        fontSize: 11,
                                        color: "#E8673A",
                                        fontFamily: "var(--font-dm-mono, monospace)",
                                        letterSpacing: "0.06em",
                                    }}
                                >
                                    {lang.accent}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── FEATURES ─────────────────────────────────────────── */}
            <section id="features" style={{ padding: "120px 60px" }}>
                <div className="section-tag">// Features</div>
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
                            onMouseEnter={e => { if (!f.featured) e.currentTarget.style.background = "#362A1A"; }}
                            onMouseLeave={e => { if (!f.featured) e.currentTarget.style.background = "#2C2015"; }}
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
                    <div className="section-tag">// Post-call report</div>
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
            // Pricing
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
                        <Link
                            href="/sign-up"
                            style={{
                                display: "block",
                                textAlign: "center",
                                padding: 14,
                                borderRadius: 4,
                                fontSize: 14,
                                fontWeight: 500,
                                textDecoration: "none",
                                transition: "all 0.2s",
                                letterSpacing: "0.02em",
                                border: "1px solid rgba(255,255,255,0.15)",
                                color: "#9A8A72",
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.borderColor = "#E8673A";
                                e.currentTarget.style.color = "#F5EDD8";
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
                                e.currentTarget.style.color = "#9A8A72";
                            }}
                        >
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
                                    }}
                                >
                                    <span style={{ color: "#E8673A", fontWeight: 700 }}>✓</span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <Link
                            href="/sign-up"
                            style={{
                                display: "block",
                                textAlign: "center",
                                padding: 14,
                                borderRadius: 4,
                                fontSize: 14,
                                fontWeight: 500,
                                textDecoration: "none",
                                background: "#E8673A",
                                color: "white",
                                transition: "all 0.2s",
                                letterSpacing: "0.02em",
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.background = "#FF7A4A";
                                e.currentTarget.style.boxShadow = "0 8px 24px rgba(232,103,58,0.4)";
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.background = "#E8673A";
                                e.currentTarget.style.boxShadow = "none";
                            }}
                        >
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
