"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton, useAuth } from "@clerk/nextjs";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const pathname = usePathname();
    const { isSignedIn } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Close mobile menu completely on route change
    useEffect(() => {
        setIsMenuOpen(false);
    }, [pathname]);

    const links = pathname === "/" 
        ? [
            { href: "#how", label: "How it works" },
            { href: "#features", label: "Features" },
            { href: "#pricing", label: "Pricing" }
        ]
        : [
            { href: "/dashboard", label: "Dashboard" },
            { href: "/calls", label: "Calls" },
            { href: "/progress", label: "Progress" },
            { href: "/vocabulary", label: "Vocabulary" },
            { href: "/settings", label: "Settings" }
        ];

    const showDashboardLinks = pathname !== "/";

    return (
        <nav className="w-full bg-[var(--midnight)] border-b border-white/5 sticky top-0 z-50">
            <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href={pathname === "/" ? "/" : "/dashboard"} className="flex items-center gap-1">
                    <span className="font-playfair text-2xl text-[var(--cream)] font-semibold tracking-tight">Lingua</span>
                    <span className="font-playfair text-2xl text-[var(--coral)] font-semibold tracking-tight">Call</span>
                </Link>

                {/* Navigation Links */}
                <div className="hidden md:flex items-center gap-8">
                    {links.map((link) => {
                        const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`text-sm font-medium transition-colors ${isActive
                                    ? "text-[var(--coral)]"
                                    : "text-[var(--text-dim)] hover:text-[var(--cream)]"
                                    }`}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                </div>

                {/* User Profile & Mobile Toggle */}
                <div className="flex items-center gap-4">
                    {isSignedIn ? (
                        <UserButton
                            appearance={{
                                elements: {
                                    userButtonAvatarBox: "w-8 h-8 rounded-full border border-white/10"
                                }
                            }}
                        />
                    ) : (
                        <Link href="/sign-up" className="bg-[var(--coral)] text-white px-5 py-2 rounded-sm text-sm font-medium hover:bg-[var(--coral-bright)] transition-colors">
                            Get Started
                        </Link>
                    )}

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-[var(--cream)] hover:text-white"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle Menu"
                    >
                        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown Menu */}
            {isMenuOpen && (
                <div className="md:hidden border-t border-white/5 bg-[var(--surface)] px-6 py-4 flex flex-col gap-4 shadow-xl">
                    {links.map((link) => {
                        const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`block text-base font-medium transition-colors ${isActive
                                    ? "text-[var(--coral)]"
                                    : "text-[var(--text-dim)] hover:text-[var(--cream)]"
                                    }`}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                </div>
            )}
        </nav>
    );
}
