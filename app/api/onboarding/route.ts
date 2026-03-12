import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

// ── Validation schema ──────────────────────────────────────────────────────

const VALID_LANGUAGES = ["French", "Spanish", "Mandarin", "Portuguese", "Japanese", "German", "English"] as const;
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
        // 3. Upsert user row — creates it if Clerk webhook hasn't fired yet.
        //    phone_number uses a placeholder; will be overwritten once the user
        //    adds their number (or when the Clerk webhook updates the row).
        const user = await prisma.user.upsert({
            where: { clerk_id: userId },
            create: {
                clerk_id: userId,
                phone_number: `PENDING_${userId}`,
                target_language: language,
                target_accent: accent,
                proficiency,
            },
            update: {
                target_language: language,
                target_accent: accent,
                proficiency,
            },
            select: { id: true },
        });

        // 4. Create call schedule (delete any existing active ones first to avoid dupes)
        await prisma.$transaction([
            prisma.callSchedule.deleteMany({
                where: { user_id: user.id, is_active: true },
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
