import type { LanguageOption, AccentOption, LevelOption, Language } from "@/types/onboarding";

// ── Language cards ─────────────────────────────────────────────────────────

export const LANGUAGE_OPTIONS: LanguageOption[] = [
    { language: "French", flag: "🇫🇷", speakers: "274 million" },
    { language: "Spanish", flag: "🇪🇸", speakers: "485 million" },
    { language: "Mandarin", flag: "🇨🇳", speakers: "920 million" },
    { language: "Portuguese", flag: "🇧🇷", speakers: "263 million" },
    { language: "Japanese", flag: "🇯🇵", speakers: "125 million" },
    { language: "German", flag: "🇩🇪", speakers: "132 million" },
    { language: "English", flag: "🇺🇸", speakers: "1.5 billion" },
];

// ── Accents by language ────────────────────────────────────────────────────

export const ACCENT_OPTIONS: Record<Language, AccentOption[]> = {
    French: [
        { accent: "Parisian", region: "Standard French spoken in Paris and Île-de-France" },
        { accent: "Quebec", region: "North American French spoken in Québec, Canada" },
        { accent: "Belgian", region: "French spoken in Brussels and Wallonia, Belgium" },
    ],
    Spanish: [
        { accent: "Mexican", region: "Latin American Spanish spoken in Mexico City" },
        { accent: "Castilian", region: "Standard European Spanish spoken in Madrid" },
        { accent: "Argentine", region: "Rioplatense Spanish spoken in Buenos Aires" },
    ],
    Mandarin: [
        { accent: "Beijing", region: "Standard Mandarin (Pǔtōnghuà), Beijing dialect" },
        { accent: "Taiwanese", region: "Mandarin as spoken in Taiwan (Traditional)" },
    ],
    Portuguese: [
        { accent: "Brazilian", region: "Brazilian Portuguese spoken in São Paulo & Rio" },
        { accent: "European", region: "European Portuguese spoken in Lisbon, Portugal" },
    ],
    Japanese: [
        { accent: "Tokyo", region: "Standard Japanese (Hyōjungo), Tokyo dialect" },
        { accent: "Osaka", region: "Kansai dialect spoken in Osaka and Kyoto" },
    ],
    German: [
        { accent: "Berliner", region: "Northern Standard German spoken in Berlin" },
        { accent: "Bavarian", region: "Southern dialect spoken in Munich and Bavaria" },
        { accent: "Austrian", region: "Austrian Standard German spoken in Vienna" },
    ],
    English: [
        { accent: "American", region: "Standard American English (General American)" },
        { accent: "British", region: "Standard British English (RP / Southern)" },
        { accent: "Australian", region: "Standard Australian English" },
    ],
};

// ── Proficiency levels ─────────────────────────────────────────────────────

export const LEVEL_OPTIONS: LevelOption[] = [
    {
        level: "Beginner",
        description: "Little to no prior knowledge. You're starting from zero.",
        example: "I can say hello and count to ten.",
    },
    {
        level: "Intermediate",
        description: "You know the basics and can hold simple conversations.",
        example: "I can order food, give directions, and talk about my day.",
    },
    {
        level: "Advanced",
        description: "Comfortable in complex conversations. You want to polish.",
        example: "I can debate, tell stories, and understand most native speech.",
    },
];

// ── Time slots (15-min intervals, 6 AM – 11:45 PM) ────────────────────────

function generateTimeSlots(): string[] {
    const slots: string[] = [];
    for (let h = 6; h < 24; h++) {
        for (let m = 0; m < 60; m += 15) {
            const period = h < 12 ? "AM" : "PM";
            const displayHour = h % 12 === 0 ? 12 : h % 12;
            const displayMin = m.toString().padStart(2, "0");
            slots.push(`${displayHour}:${displayMin} ${period}`);
        }
    }
    return slots;
}

export const TIME_SLOTS: string[] = generateTimeSlots();

// ── Common timezones (curated list) ───────────────────────────────────────

export const COMMON_TIMEZONES: string[] = [
    "America/New_York",
    "America/Chicago",
    "America/Denver",
    "America/Los_Angeles",
    "America/Phoenix",
    "America/Anchorage",
    "America/Honolulu",
    "America/Toronto",
    "America/Vancouver",
    "America/Montreal",
    "America/Mexico_City",
    "America/Bogota",
    "America/Lima",
    "America/Santiago",
    "America/Sao_Paulo",
    "America/Buenos_Aires",
    "Europe/London",
    "Europe/Paris",
    "Europe/Berlin",
    "Europe/Madrid",
    "Europe/Rome",
    "Europe/Amsterdam",
    "Europe/Brussels",
    "Europe/Zurich",
    "Europe/Vienna",
    "Europe/Warsaw",
    "Europe/Stockholm",
    "Europe/Moscow",
    "Africa/Cairo",
    "Africa/Lagos",
    "Africa/Johannesburg",
    "Asia/Dubai",
    "Asia/Kolkata",
    "Asia/Dhaka",
    "Asia/Bangkok",
    "Asia/Singapore",
    "Asia/Hong_Kong",
    "Asia/Shanghai",
    "Asia/Tokyo",
    "Asia/Seoul",
    "Australia/Sydney",
    "Australia/Melbourne",
    "Australia/Brisbane",
    "Pacific/Auckland",
];
