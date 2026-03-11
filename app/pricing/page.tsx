"use client";

import { useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { Check, X } from "lucide-react";
import Navbar from "@/components/layout/Navbar";

export default function PricingPage() {
    const { user, isLoaded } = useUser();
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    // Simplistic check for demo (Server check happens securely anyway)
    // Production app might fetch standard user profile from /api/users/me 
    // to check exact Supabase tier
    const isPro = false; // Mock derived state for purely UI 

    const handleUpgrade = async () => {
        if (!user) {
            router.push("/sign-in?redirect_url=/pricing");
            return;
        }

        setIsLoading(true);
        try {
            const res = await fetch("/api/stripe/checkout", { method: "POST" });
            const data = await res.json();

            if (data.url) {
                window.location.href = data.url;
            } else if (data.alreadyPro) {
                router.push("/dashboard");
            } else {
                console.error("Failed to create checkout session");
                setIsLoading(false);
            }
        } catch (err) {
            console.error("Checkout error:", err);
            setIsLoading(false);
        }
    };

    const handlePortal = async () => {
        setIsLoading(true);
        try {
            const res = await fetch("/api/stripe/portal", { method: "POST" });
            const data = await res.json();

            if (data.url) {
                window.location.href = data.url;
            } else {
                setIsLoading(false);
            }
        } catch (err) {
            console.error("Portal error:", err);
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[var(--midnight)] text-[var(--cream)] font-sans">
            <Navbar />

            <main className="max-w-[1200px] mx-auto px-6 py-20">
                <div className="text-center mb-16">
                    <h1 className="font-playfair text-5xl md:text-6xl text-[var(--cream)] mb-4">Simple, honest pricing</h1>
                    <p className="text-[var(--text-dim)] text-lg">Cancel anytime. No hidden fees.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto items-start">
                    {/* Free Card */}
                    <div className="bg-[var(--surface)] border border-white/5 rounded-2xl p-8 flex flex-col h-full">
                        <div className="mb-8">
                            <h2 className="font-playfair text-3xl mb-2">Free</h2>
                            <div className="text-4xl font-playfair">$0 <span className="text-lg text-[var(--text-dim)] font-sans">/ month</span></div>
                        </div>

                        <div className="flex-grow">
                            <ul className="flex flex-col gap-4 mb-8 text-[var(--cream)]">
                                <li className="flex items-center gap-3"><Check className="text-[var(--sage)] w-5 h-5" /> 1 AI call per week</li>
                                <li className="flex items-center gap-3"><Check className="text-[var(--sage)] w-5 h-5" /> Basic feedback</li>
                                <li className="flex items-center gap-3"><Check className="text-[var(--sage)] w-5 h-5" /> 2 languages</li>
                                <li className="flex items-center gap-3 text-white/30"><X className="w-5 h-5" /> Detailed analysis</li>
                                <li className="flex items-center gap-3 text-white/30"><X className="w-5 h-5" /> Vocabulary tracking</li>
                                <li className="flex items-center gap-3 text-white/30"><X className="w-5 h-5" /> Progress charts</li>
                            </ul>
                        </div>

                        {!user ? (
                            <button onClick={() => router.push("/sign-up")} className="w-full py-4 text-center border border-white/20 rounded-md font-medium hover:bg-white/5 transition-colors">
                                Get Started
                            </button>
                        ) : !isPro ? (
                            <button disabled className="w-full py-4 text-center border border-[var(--text-dim)] text-[var(--text-dim)] rounded-md font-medium opacity-50 cursor-not-allowed">
                                Current Plan
                            </button>
                        ) : (
                            <button disabled className="w-full py-4 text-transparent/0">Spacer</button>
                        )}
                    </div>

                    {/* Pro Card */}
                    <div className="bg-[var(--surface)] border-2 border-[var(--coral)] rounded-2xl p-8 flex flex-col h-full relative md:-mt-4 shadow-2xl">
                        <div className="absolute top-0 right-8 -translate-y-1/2 bg-[var(--coral)] text-white text-xs font-bold px-3 py-1 rounded-full tracking-wide">
                            MOST POPULAR
                        </div>

                        <div className="mb-8">
                            <h2 className="font-playfair text-3xl mb-2">Pro</h2>
                            <div className="text-4xl font-playfair text-[var(--coral)]">$19.99 <span className="text-lg text-[var(--text-dim)] font-sans">/ month</span></div>
                        </div>

                        <div className="flex-grow">
                            <ul className="flex flex-col gap-4 mb-8 text-[var(--cream)]">
                                <li className="flex items-center gap-3"><Check className="text-[var(--sage)] w-5 h-5" /> 8 AI calls per month</li>
                                <li className="flex items-center gap-3"><Check className="text-[var(--sage)] w-5 h-5" /> Detailed pronunciation analysis</li>
                                <li className="flex items-center gap-3"><Check className="text-[var(--sage)] w-5 h-5" /> Vocabulary tracking</li>
                                <li className="flex items-center gap-3"><Check className="text-[var(--sage)] w-5 h-5" /> Progress charts</li>
                                <li className="flex items-center gap-3"><Check className="text-[var(--sage)] w-5 h-5" /> 6 languages</li>
                                <li className="flex items-center gap-3"><Check className="text-[var(--sage)] w-5 h-5" /> Priority support</li>
                            </ul>
                        </div>

                        {isPro ? (
                            <button
                                onClick={handlePortal}
                                disabled={isLoading}
                                className="w-full py-4 text-center border border-[var(--coral)] text-[var(--coral)] rounded-md font-medium hover:bg-[var(--coral)]/10 transition-colors"
                            >
                                {isLoading ? "Loading..." : "Manage Subscription"}
                            </button>
                        ) : (
                            <button
                                onClick={handleUpgrade}
                                disabled={isLoading}
                                className="w-full py-4 text-center bg-[var(--coral)] text-white rounded-md font-medium hover:bg-[#D55A30] transition-colors"
                            >
                                {isLoading ? "Loading Stripe..." : "Upgrade to Pro"}
                            </button>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
