"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import LanguageStep from "@/components/onboarding/LanguageStep";
import AccentStep from "@/components/onboarding/AccentStep";
import LevelStep from "@/components/onboarding/LevelStep";
import ScheduleStep from "@/components/onboarding/ScheduleStep";
import ConfirmStep from "@/components/onboarding/ConfirmStep";
import type {
    Language,
    Accent,
    ProficiencyLevel,
    DayOfWeek,
    OnboardingState,
    OnboardingPayload,
} from "@/types/onboarding";

const TOTAL_STEPS = 5;

const DEFAULT_STATE: OnboardingState = {
    language: null,
    accent: null,
    proficiency: null,
    daysOfWeek: [],
    timeSlot: "8:00 AM",
    timezone: "",
};

function canProceed(step: number, state: OnboardingState): boolean {
    switch (step) {
        case 1: return state.language !== null;
        case 2: return state.accent !== null;
        case 3: return state.proficiency !== null;
        case 4: return state.daysOfWeek.length > 0 && Boolean(state.timeSlot) && Boolean(state.timezone);
        case 5: return true;
        default: return false;
    }
}

export default function OnboardingPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [state, setState] = useState<OnboardingState>(DEFAULT_STATE);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [animating, setAnimating] = useState(false);

    function advanceStep(): void {
        if (!canProceed(step, state) || animating) return;
        setAnimating(true);
        setTimeout(() => {
            setStep((s) => s + 1);
            setAnimating(false);
        }, 200);
    }

    function retreatStep(): void {
        if (step <= 1 || animating) return;
        setAnimating(true);
        setTimeout(() => {
            setStep((s) => s - 1);
            setAnimating(false);
        }, 200);
    }

    const setLanguage = useCallback((language: Language) => {
        // Reset accent when language changes
        setState((prev) => ({ ...prev, language, accent: null }));
    }, []);

    const setAccent = useCallback((accent: Accent) => {
        setState((prev) => ({ ...prev, accent }));
    }, []);

    const setProficiency = useCallback((proficiency: ProficiencyLevel) => {
        setState((prev) => ({ ...prev, proficiency }));
    }, []);

    const setDays = useCallback((daysOfWeek: DayOfWeek[]) => {
        setState((prev) => ({ ...prev, daysOfWeek }));
    }, []);

    const setTime = useCallback((timeSlot: string) => {
        setState((prev) => ({ ...prev, timeSlot }));
    }, []);

    const setTimezone = useCallback((timezone: string) => {
        setState((prev) => ({ ...prev, timezone }));
    }, []);

    async function handleConfirm(): Promise<void> {
        if (
            !state.language ||
            !state.accent ||
            !state.proficiency ||
            state.daysOfWeek.length === 0 ||
            !state.timeSlot ||
            !state.timezone
        ) {
            setError("Please complete all steps before proceeding.");
            return;
        }

        setIsSubmitting(true);
        setError(null);

        const payload: OnboardingPayload = {
            language: state.language,
            accent: state.accent,
            proficiency: state.proficiency,
            daysOfWeek: state.daysOfWeek,
            timeSlot: state.timeSlot,
            timezone: state.timezone,
        };

        try {
            const res = await fetch("/api/onboarding", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const data = (await res.json()) as { success?: boolean; error?: string };

            if (!res.ok || !data.success) {
                setError(data.error ?? "Something went wrong. Please try again.");
                return;
            }

            router.push("/dashboard");
        } catch (err) {
            console.error("[OnboardingPage] handleConfirm", err);
            setError("Network error — please check your connection and try again.");
        } finally {
            setIsSubmitting(false);
        }
    }

    const progressPct = ((step - 1) / (TOTAL_STEPS - 1)) * 100;
    const canGoNext = canProceed(step, state);

    return (
        <div className="onboarding-shell">
            {/* Progress bar */}
            <header className="onboarding-header">
                <a href="/" className="onboarding-logo">
                    LinguaCall
                </a>
                <div className="progress-track" role="progressbar" aria-valuenow={step} aria-valuemin={1} aria-valuemax={TOTAL_STEPS}>
                    <div
                        className="progress-fill"
                        style={{ width: `${progressPct}%` }}
                    />
                </div>
                <span className="progress-label">{step} / {TOTAL_STEPS}</span>
            </header>

            {/* Step content */}
            <main className={`onboarding-content ${animating ? "step-fade-out" : "step-fade-in"}`}>
                {step === 1 && (
                    <LanguageStep selected={state.language} onSelect={setLanguage} />
                )}
                {step === 2 && state.language && (
                    <AccentStep language={state.language} selected={state.accent} onSelect={setAccent} />
                )}
                {step === 3 && (
                    <LevelStep selected={state.proficiency} onSelect={setProficiency} />
                )}
                {step === 4 && (
                    <ScheduleStep
                        daysOfWeek={state.daysOfWeek}
                        timeSlot={state.timeSlot}
                        timezone={state.timezone}
                        onDaysChange={setDays}
                        onTimeChange={setTime}
                        onTimezoneChange={setTimezone}
                    />
                )}
                {step === 5 && (
                    <ConfirmStep
                        state={state}
                        onConfirm={handleConfirm}
                        isSubmitting={isSubmitting}
                    />
                )}

                {error && (
                    <p className="onboarding-error" role="alert">{error}</p>
                )}
            </main>

            {/* Navigation footer (steps 1–4) */}
            {step < 5 && (
                <footer className="onboarding-footer">
                    {step > 1 ? (
                        <button
                            type="button"
                            className="btn-ghost"
                            onClick={retreatStep}
                            disabled={animating}
                        >
                            ← Back
                        </button>
                    ) : (
                        <div /> /* spacer */
                    )}
                    <button
                        type="button"
                        className={`btn-primary ${!canGoNext ? "btn-primary--disabled" : ""}`}
                        onClick={advanceStep}
                        disabled={!canGoNext || animating}
                    >
                        {step === 4 ? "Review →" : "Next →"}
                    </button>
                </footer>
            )}
            {/* Step 5: back button only (CTA is inside ConfirmStep) */}
            {step === 5 && (
                <footer className="onboarding-footer">
                    <button
                        type="button"
                        className="btn-ghost"
                        onClick={retreatStep}
                        disabled={animating || isSubmitting}
                    >
                        ← Back
                    </button>
                    <div />
                </footer>
            )}
        </div>
    );
}
