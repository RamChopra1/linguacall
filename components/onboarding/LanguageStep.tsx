"use client";

import { LANGUAGE_OPTIONS } from "@/lib/onboarding-data";
import type { Language, LanguageOption } from "@/types/onboarding";

interface LanguageStepProps {
    selected: Language | null;
    onSelect: (language: Language) => void;
}

export default function LanguageStep({ selected, onSelect }: LanguageStepProps) {
    return (
        <div>
            <p className="section-tag">Step 1 of 5</p>
            <h1 className="step-heading">What language do you want to learn?</h1>
            <p className="step-sub">Choose the language your AI coach will speak to you in.</p>

            <div className="lang-grid">
                {LANGUAGE_OPTIONS.map((option: LanguageOption) => {
                    const isSelected = selected === option.language;
                    return (
                        <button
                            key={option.language}
                            className={`option-card ${isSelected ? "option-card--selected" : ""}`}
                            onClick={() => onSelect(option.language)}
                            type="button"
                        >
                            <span className="option-card__flag">{option.flag}</span>
                            <span className="option-card__name">{option.language}</span>
                            <span className="option-card__meta">{option.speakers} native speakers</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
