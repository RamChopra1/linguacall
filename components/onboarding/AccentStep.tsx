"use client";

import { ACCENT_OPTIONS } from "@/lib/onboarding-data";
import type { AccentOption } from "@/types/onboarding";
import type { Accent, Language } from "@/types/onboarding";

interface AccentStepProps {
    language: Language;
    selected: Accent | null;
    onSelect: (accent: Accent) => void;
}

export default function AccentStep({ language, selected, onSelect }: AccentStepProps) {
    const accents = ACCENT_OPTIONS[language] ?? [];

    return (
        <div>
            <p className="section-tag">Step 2 of 5</p>
            <h1 className="step-heading">Choose your accent</h1>
            <p className="step-sub">
                Pick the regional accent your AI coach will use when speaking {language}.
            </p>

            <div className="option-list">
                {accents.map((option: AccentOption) => {
                    const isSelected = selected === option.accent;
                    return (
                        <button
                            key={option.accent}
                            className={`option-card option-card--wide ${isSelected ? "option-card--selected" : ""}`}
                            onClick={() => onSelect(option.accent)}
                            type="button"
                        >
                            <span className="option-card__name">{option.accent}</span>
                            <span className="option-card__meta">{option.region}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
