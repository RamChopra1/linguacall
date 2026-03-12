// ── ONBOARDING TYPES ──────────────────────────────────────────────────────

export type Language =
    | "French"
    | "Spanish"
    | "Mandarin"
    | "Portuguese"
    | "Japanese"
    | "German"
    | "English";

export type ProficiencyLevel = "Beginner" | "Intermediate" | "Advanced";

// Accent is a free string because options differ per language
export type Accent = string;

export type DayOfWeek = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";

// ── Card data shapes ───────────────────────────────────────────────────────

export interface LanguageOption {
    language: Language;
    flag: string;
    speakers: string; // e.g. "274 million"
}

export interface AccentOption {
    accent: Accent;
    region: string; // short description, e.g. "Paris, France"
}

export interface LevelOption {
    level: ProficiencyLevel;
    description: string;
    example: string;
}

// ── Wizard state ───────────────────────────────────────────────────────────

export interface OnboardingState {
    language: Language | null;
    accent: Accent | null;
    proficiency: ProficiencyLevel | null;
    daysOfWeek: DayOfWeek[];
    timeSlot: string; // e.g. "7:30 AM"
    timezone: string; // e.g. "America/New_York"
}

// ── API payload ────────────────────────────────────────────────────────────

export interface OnboardingPayload {
    language: Language;
    accent: Accent;
    proficiency: ProficiencyLevel;
    daysOfWeek: DayOfWeek[];
    timeSlot: string;
    timezone: string;
}
