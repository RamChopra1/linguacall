"use client";

import { LANGUAGES } from "../../types/languages";

export default function LanguageScroll() {
    return (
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
    );
}
