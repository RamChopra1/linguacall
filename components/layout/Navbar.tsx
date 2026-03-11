"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";

export default function Navbar() {
    const pathname = usePathname();

    const links = [
        { href: "/dashboard", label: "Dashboard" },
        { href: "/calls", label: "Calls" },
        { href: "/progress", label: "Progress" },
        { href: "/vocabulary", label: "Vocabulary" }
    ];

    return (
        <nav className="w-full bg-[var(--midnight)] border-b border-white/5 sticky top-0 z-50">
            <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href="/dashboard" className="flex items-center gap-1">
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

                {/* User Profile */}
                <div className="flex items-center gap-4">
                    <UserButton
                        afterSignOutUrl="/"
                        appearance={{
                            elements: {
                                userButtonAvatarBox: "w-8 h-8 rounded-full border border-white/10"
                            }
                        }}
                    />
                </div>
            </div>
        </nav>
    );
}
