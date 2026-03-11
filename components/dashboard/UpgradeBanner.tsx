"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, Sparkles } from "lucide-react";

interface UpgradeBannerProps {
    totalCallsThisMonth: number;
}

export default function UpgradeBanner({ totalCallsThisMonth }: UpgradeBannerProps) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const dismissed = localStorage.getItem("upgrade-banner-dismissed");
        if (!dismissed) {
            setIsVisible(true);
        }
    }, []);

    if (!isVisible) return null;

    const maxFree = 4;
    const remaining = Math.max(0, maxFree - totalCallsThisMonth);

    const handleDismiss = () => {
        setIsVisible(false);
        localStorage.setItem("upgrade-banner-dismissed", "true");
    };

    return (
        <div className="bg-gradient-to-r from-[var(--coral)] to-[#F4855C] rounded-xl p-4 md:p-5 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-white relative shadow-xl">
            <button
                onClick={handleDismiss}
                className="absolute top-3 right-3 text-white/70 hover:text-white transition-colors"
                aria-label="Dismiss banner"
            >
                <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 md:gap-4 flex-grow mr-6">
                <div className="bg-white/20 p-2.5 rounded-full hidden sm:block">
                    <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                    <h3 className="font-playfair text-xl md:text-2xl font-bold mb-1">Upgrade to LinguaCall Pro</h3>
                    <p className="text-white/90 text-sm md:text-base font-medium">
                        You have {remaining} free call{remaining !== 1 ? 's' : ''} remaining this month. Unlock 8 monthly calls and advanced vocabulary tracking.
                    </p>
                </div>
            </div>

            <Link
                href="/pricing"
                className="shrink-0 bg-white text-[var(--coral)] px-5 py-2.5 rounded-md font-bold text-sm hover:bg-white/90 transition-colors whitespace-nowrap text-center shadow-sm"
            >
                Upgrade to Pro →
            </Link>
        </div>
    );
}
