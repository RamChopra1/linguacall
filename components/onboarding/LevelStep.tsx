"use client";

import { LEVEL_OPTIONS } from "@/lib/onboarding-data";
import type { LevelOption } from "@/types/onboarding";
import type { ProficiencyLevel } from "@/types/onboarding";

interface LevelStepProps {
    selected: ProficiencyLevel | null;
    onSelect: (level: ProficiencyLevel) => void;
}

export default function LevelStep({ selected, onSelect }: LevelStepProps) {
    return (
        <div>
            <p className="section-tag">Step 3 of 5</p>
            <h1 className="step-heading">What&apos;s your current level?</h1>
            <p className="step-sub">Be honest — your coach calibrates entirely to your level.</p>

            <div className="option-list">
                {LEVEL_OPTIONS.map((option: LevelOption) => {
                    const isSelected = selected === option.level;
                    return (
                        <button
                            key={option.level}
                            className={`option-card option-card--wide ${isSelected ? "option-card--selected" : ""}`}
                            onClick={() => onSelect(option.level)}
                            type="button"
                        >
                            <div className="level-card__inner">
                                <span className="option-card__name">{option.level}</span>
                                <span className="option-card__meta">{option.description}</span>
                                <span className="level-card__example">&ldquo;{option.example}&rdquo;</span>
                            </div>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
