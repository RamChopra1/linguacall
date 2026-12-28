/**
 * The weekday ("Mon") and time ("8:00 AM") at `now` in a timezone, in the same
 * format as CallSchedule.days_of_week and CallSchedule.time_slot.
 *
 * Uses formatToParts instead of splitting the formatted string, because the
 * separator between weekday and time is not guaranteed ("Mon 8:00 AM", no comma).
 */
export function localDayAndTime(now: Date, timeZone: string): { day: string; time: string } {
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone,
        weekday: "short",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
    }).formatToParts(now);

    const get = (type: Intl.DateTimeFormatPartTypes) =>
        parts.find((part) => part.type === type)?.value ?? "";

    return {
        day: get("weekday"),
        time: `${get("hour")}:${get("minute")} ${get("dayPeriod").toUpperCase()}`,
    };
}

export function isCallDue(
    now: Date,
    schedule: { days_of_week: string[]; time_slot: string; timezone: string }
): boolean {
    const { day, time } = localDayAndTime(now, schedule.timezone);
    return schedule.days_of_week.includes(day) && schedule.time_slot.trim().toUpperCase() === time;
}
