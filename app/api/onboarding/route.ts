import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

// ── Validation schema ──────────────────────────────────────────────────────

const VALID_LANGUAGES = ["French", "Spanish", "Mandarin", "Portuguese", "Japanese", "German"] as const;
const VALID_LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;
const VALID_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

const onboardingSchema = z.object({
    language: z.enum(VALID_LANGUAGES),
    accent: z.string().min(1, "Accent is required"),
    proficiency: z.enum(VALID_LEVELS),
    daysOfWeek: z
        .array(z.enum(VALID_DAYS))
        .min(1, "Select at least one day"),
    timeSlot: z.string().min(1, "Time slot is required"),
    timezone: z.string().min(1, "Timezone is required"),
});

// ── POST /api/onboarding ───────────────────────────────────────────────────

export async function POST(req: NextRequest): Promise<NextResponse> {
    // 1. Verify Clerk session
    const { userId } = await auth();
    if (!userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2. Parse and validate request body
    let body: unknown;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    const parsed = onboardingSchema.safeParse(body);
    if (!parsed.success) {
        const message = parsed.error.issues[0]?.message ?? "Invalid request body";
        return NextResponse.json({ error: message }, { status: 400 });
    }

    const { language, accent, proficiency, daysOfWeek, timeSlot, timezone } = parsed.data;

    try {
        // 3. Find the user row by clerk_id
        const user = await prisma.user.findUnique({
            where: { clerk_id: userId },
            select: { id: true },
        });

        if (!user) {
            return NextResponse.json(
                { error: "User account not found. Please contact support." },
                { status: 404 }
            );
        }

        // 4. Update user preferences + create call schedule in a transaction
        await prisma.$transaction([
            prisma.user.update({
                where: { id: user.id },
                data: {
                    target_language: language,
                    target_accent: accent,
                    proficiency,
                },
            }),
            prisma.callSchedule.create({
                data: {
                    user_id: user.id,
                    days_of_week: daysOfWeek,
                    time_slot: timeSlot,
                    timezone,
                    is_active: true,
                },
            }),
        ]);

        return NextResponse.json({ success: true }, { status: 200 });
    } catch (err) {
        console.error("[POST /api/onboarding]", err);
        return NextResponse.json(
            { error: "Failed to save your preferences. Please try again." },
            { status: 500 }
        );
    }
}
