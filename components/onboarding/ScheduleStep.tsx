"use client";

import { useState, useEffect } from "react";
import { TIME_SLOTS, COMMON_TIMEZONES } from "@/lib/onboarding-data";
import type { DayOfWeek } from "@/types/onboarding";

const ALL_DAYS: DayOfWeek[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

interface ScheduleStepProps {
    daysOfWeek: DayOfWeek[];
    timeSlot: string;
    timezone: string;
    onDaysChange: (days: DayOfWeek[]) => void;
    onTimeChange: (time: string) => void;
    onTimezoneChange: (tz: string) => void;
}

export default function ScheduleStep({
    daysOfWeek,
    timeSlot,
    timezone,
    onDaysChange,
    onTimeChange,
    onTimezoneChange,
}: ScheduleStepProps) {
    const [tzSearch, setTzSearch] = useState("");

    // Auto-detect timezone on mount if not already set
    useEffect(() => {
        if (!timezone) {
            const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
            onTimezoneChange(detected);
        }
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    function toggleDay(day: DayOfWeek): void {
        if (daysOfWeek.includes(day)) {
            // Don't allow deselecting the last day
            if (daysOfWeek.length === 1) return;
            onDaysChange(daysOfWeek.filter((d) => d !== day));
        } else {
            onDaysChange([...daysOfWeek, day]);
        }
    }

    const filteredTimezones = COMMON_TIMEZONES.filter((tz: string) =>
        tz.toLowerCase().includes(tzSearch.toLowerCase())
    );

    const selectedDaysLabel = daysOfWeek.length > 0
        ? daysOfWeek.join(", ")
        : "no days selected";

    const tzAbbr = timezone
        ? new Date().toLocaleTimeString("en-US", { timeZoneName: "short", timeZone: timezone }).split(" ").pop() ?? timezone
        : "";

    return (
        <div>
            <p className="section-tag">Step 4 of 5</p>
            <h1 className="step-heading">When should we call you?</h1>
            <p className="step-sub">Pick your days, time, and timezone. We&apos;ll call on schedule, every week.</p>

            {/* Days of week */}
            <div className="schedule-section">
                <label className="schedule-label">Days of the week</label>
                <div className="day-pills">
                    {ALL_DAYS.map((day) => {
                        const isActive = daysOfWeek.includes(day);
                        return (
                            <button
                                key={day}
                                type="button"
                                className={`day-pill ${isActive ? "day-pill--active" : ""}`}
                                onClick={() => toggleDay(day)}
                            >
                                {day}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Time slot */}
            <div className="schedule-section">
                <label className="schedule-label" htmlFor="time-slot">Call time</label>
                <select
                    id="time-slot"
                    value={timeSlot}
                    onChange={(e) => onTimeChange(e.target.value)}
                    className="schedule-select"
                >
                    {TIME_SLOTS.map((slot: string) => (
                        <option key={slot} value={slot}>{slot}</option>
                    ))}
                </select>
            </div>

            {/* Timezone */}
            <div className="schedule-section">
                <label className="schedule-label" htmlFor="tz-search">Timezone</label>
                <input
                    id="tz-search"
                    type="text"
                    placeholder="Search timezone..."
                    value={tzSearch}
                    onChange={(e) => setTzSearch(e.target.value)}
                    className="schedule-select"
                    style={{ marginBottom: "8px" }}
                />
                <select
                    value={timezone}
                    onChange={(e) => onTimezoneChange(e.target.value)}
                    className="schedule-select"
                    size={5}
                >
                    {filteredTimezones.map((tz: string) => (
                        <option key={tz} value={tz}>{tz}</option>
                    ))}
                </select>
            </div>

            {/* Preview */}
            {daysOfWeek.length > 0 && timeSlot && timezone && (
                <div className="schedule-preview">
                    <span className="schedule-preview__icon">📅</span>
                    <span>
                        We&apos;ll call you on <strong>{selectedDaysLabel}</strong> at{" "}
                        <strong>{timeSlot}</strong>{" "}
                        <span className="schedule-preview__tz">({tzAbbr})</span>
                    </span>
                </div>
            )}
        </div>
    );
}
