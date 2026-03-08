import type { Metadata } from "next";
import { Playfair_Display, DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-playfair",
    weight: ["400", "700", "900"],
    style: ["normal", "italic"],
});

const dmSans = DM_Sans({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-dm-sans",
    weight: ["300", "400", "500"],
});

const dmMono = DM_Mono({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-dm-mono",
    weight: ["400", "500"],
});

export const metadata: Metadata = {
    title: "LinguaCall — The AI That Calls You",
    description:
        "Book a time slot. We ring your phone. A native-accent AI coach talks with you for 20 minutes — then sends a full report of your progress.",
    keywords: [
        "language learning",
        "AI tutor",
        "accent coaching",
        "outbound phone call",
        "Spanish",
        "French",
        "Mandarin",
        "fluency",
    ],
    openGraph: {
        title: "LinguaCall — The AI That Calls You",
        description:
            "Scheduled outbound AI calls for conversational language practice. No app to open — the AI calls you.",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const clerkKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
    const hasValidKey = clerkKey && !clerkKey.includes("REPLACE_ME");

    if (!hasValidKey) {
        return (
            <html
                lang="en"
                className={`${playfair.variable} ${dmSans.variable} ${dmMono.variable}`}
            >
                <body>{children}</body>
            </html>
        );
    }

    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { ClerkProvider } = require("@clerk/nextjs");

    return (
        <ClerkProvider>
            <html
                lang="en"
                className={`${playfair.variable} ${dmSans.variable} ${dmMono.variable}`}
            >
                <body>{children}</body>
            </html>
        </ClerkProvider>
    );
}
