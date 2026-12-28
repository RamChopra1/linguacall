/**
 * Removes spaces and punctuation and returns the number in E.164 format
 * ("+14165550123"), or null if it is not a full international number.
 */
export function normalizePhone(input: unknown): string | null {
    if (typeof input !== "string") return null;
    const cleaned = input.replace(/[\s().-]/g, "");
    return /^\+[1-9]\d{7,14}$/.test(cleaned) ? cleaned : null;
}
