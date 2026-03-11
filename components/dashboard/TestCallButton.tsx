"use client";

import { useState } from "react";
import { Phone } from "lucide-react";

export function TestCallButton() {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleTestCall = async () => {
        setLoading(true);
        setMessage("");
        setError("");

        try {
            const res = await fetch("/api/calls/trigger", { method: "POST" });
            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Failed to trigger call");
            }

            setMessage(`Success! Call ID: ${data.callId}`);
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : "Unknown error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            style={{
                backgroundColor: "var(--surface, #2C2015)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "8px",
                padding: "32px",
                marginBottom: "32px",
            }}
        >
            <h2
                style={{
                    fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                    fontWeight: 700,
                    fontSize: "24px",
                    color: "var(--cream, #F5EDD8)",
                    marginBottom: "8px",
                }}
            >
                Manual Test
            </h2>

            <p
                style={{
                    fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                    color: "var(--text-dim, #9A8A72)",
                    fontSize: "15px",
                    marginBottom: "16px",
                }}
            >
                Trigger an outbound AI call to your phone immediately.
            </p>

            <div style={{ marginBottom: "24px" }}>
                <span
                    style={{
                        display: "inline-block",
                        fontFamily: "var(--font-dm-mono), 'DM Mono', monospace",
                        fontSize: "12px",
                        fontWeight: 500,
                        color: "#E84040",
                        backgroundColor: "rgba(232, 64, 64, 0.1)",
                        padding: "6px 12px",
                        borderRadius: "4px",
                    }}
                >
                    ⚠️ Test only — uses real phone credits
                </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
                <button
                    onClick={handleTestCall}
                    disabled={loading}
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        backgroundColor: "var(--coral, #E8673A)",
                        color: "#ffffff",
                        fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                        fontWeight: 500,
                        fontSize: "15px",
                        padding: "14px 28px",
                        borderRadius: "4px",
                        border: "none",
                        cursor: loading ? "not-allowed" : "pointer",
                        opacity: loading ? 0.7 : 1,
                    }}
                >
                    {loading ? "Triggering..." : "Test Call Now"}
                    <Phone style={{ width: "16px", height: "16px", strokeWidth: 2 }} />
                </button>

                {message && (
                    <span style={{ color: "var(--sage, #7A9E7E)", fontSize: "14px", fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif" }}>
                        {message}
                    </span>
                )}
            </div>

            {error && (
                <div style={{
                    marginTop: "24px",
                    backgroundColor: "var(--surface, #2C2015)",
                    border: "1px solid #E84040",
                    borderRadius: "8px",
                    padding: "16px",
                }}>
                    <p style={{
                        color: "#E84040",
                        fontSize: "14px",
                        fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                        margin: 0,
                        fontWeight: 500
                    }}>
                        {error}
                    </p>
                </div>
            )}
        </div>
    );
}
