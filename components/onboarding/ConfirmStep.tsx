"use client";

import type { OnboardingState } from "@/types/onboarding";

interface ConfirmStepProps {
    state: OnboardingState;
    onConfirm: () => void;
    isSubmitting: boolean;
}

export default function ConfirmStep({ state, onConfirm, isSubmitting }: ConfirmStepProps) {
    const rows: Array<{ label: string; value: string }> = [
        { label: "Language", value: state.language ?? "—" },
        { label: "Accent", value: state.accent ?? "—" },
        { label: "Level", value: state.proficiency ?? "—" },
        { label: "Call days", value: state.daysOfWeek.join(", ") || "—" },
        { label: "Call time", value: state.timeSlot || "—" },
        { label: "Timezone", value: state.timezone || "—" },
    ];

    return (
        <div>
            <p className="section-tag">Step 5 of 5</p>
            <h1 className="step-heading">You&apos;re all set.</h1>
            <p className="step-sub">
                Review your preferences below. Your first call will be scheduled automatically.
            </p>

            <div className="confirm-table">
                {rows.map(({ label, value }) => (
                    <div key={label} className="confirm-row">
                        <span className="confirm-row__label">{label}</span>
                        <span className="confirm-row__value">{value}</span>
                    </div>
                ))}
            </div>

            <button
                type="button"
                className="btn-primary confirm-cta"
                onClick={onConfirm}
                disabled={isSubmitting}
            >
                {isSubmitting ? (
                    <>
                        <span className="spinner" />
                        Saving…
                    </>
                ) : (
                    <>Start Learning →</>
                )}
            </button>
        </div>
    );
}
