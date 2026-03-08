import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                midnight: "#1A1208",
                "warm-dark": "#231A0E",
                surface: "#2C2015",
                surface2: "#362A1A",
                cream: "#F5EDD8",
                "cream-dim": "#C9B99A",
                coral: "#E8673A",
                "coral-bright": "#FF7A4A",
                gold: "#C9973A",
                "gold-light": "#E8B84B",
                sage: "#7A9E7E",
                "lc-text": "#F0E6CC",
                "text-dim": "#9A8A72",
            },
            fontFamily: {
                playfair: ["var(--font-playfair)", "Playfair Display", "serif"],
                "dm-sans": ["var(--font-dm-sans)", "DM Sans", "sans-serif"],
                "dm-mono": ["var(--font-dm-mono)", "DM Mono", "monospace"],
            },
            backgroundImage: {
                "hero-gradient":
                    "radial-gradient(ellipse 60% 70% at 70% 50%, rgba(232,103,58,0.08) 0%, transparent 70%)",
            },
            animation: {
                "fade-up": "fadeUp 0.8s ease both",
                "phone-float": "phoneFloat 4s ease-in-out infinite",
                "glow-pulse": "glowPulse 3s ease infinite",
                "ring-expand": "ringExpand 3s ease infinite",
                "wave-anim": "waveAnim 1.2s ease infinite",
                "avatar-pulse": "avatarPulse 2s ease infinite",
                "bubble-float": "bubbleFloat 4s ease-in-out infinite",
                "scroll-langs": "scrollLangs 20s linear infinite",
                "dot-pulse": "pulse 2s ease infinite",
            },
        },
    },
    plugins: [],
};
export default config;
