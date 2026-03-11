export interface Language {
    flag: string;
    name: string;
    accent: string;
}

export const LANGUAGES: Language[] = [
    { flag: "🇫🇷", name: "French", accent: "Parisian" },
    { flag: "🇲🇽", name: "Spanish", accent: "Mexican" },
    { flag: "🇩🇪", name: "German", accent: "Berliner" },
    { flag: "🇯🇵", name: "Japanese", accent: "Tokyo" },
    { flag: "🇧🇷", name: "Portuguese", accent: "Brazilian" },
    { flag: "🇨🇳", name: "Mandarin", accent: "Beijing" },
    { flag: "🇮🇹", name: "Italian", accent: "Roman" },
    { flag: "🇰🇷", name: "Korean", accent: "Seoul" },
    { flag: "🇬🇧", name: "English", accent: "London" },
    { flag: "🇦🇪", name: "Arabic", accent: "Gulf" },
    { flag: "🇮🇳", name: "Hindi", accent: "Mumbai" },
    { flag: "🇳🇱", name: "Dutch", accent: "Amsterdam" },
];
