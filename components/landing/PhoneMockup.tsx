"use client";

import { useEffect, useState } from "react";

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

export default function PhoneMockup() {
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
