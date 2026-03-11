import { inngest } from "../client";
import { prisma } from "@/lib/prisma";
import { initiateCall } from "@/lib/retell";

export const initiateLanguageCalls = inngest.createFunction(
    { id: "initiate-language-calls" },
    { cron: "* * * * *" }, // Run every minute
    async ({ step }) => {
        const now = new Date();

        return await step.run("process-calls", async () => {
            // Find all active schedules
            const schedules = await prisma.callSchedule.findMany({
                where: { is_active: true },
                include: { user: true }
            });

            let triggered = 0;

            for (const schedule of schedules) {
                // Skip missing or unconfigured phone numbers
                if (!schedule.user?.phone_number || schedule.user.phone_number.startsWith("PENDING_")) {
                    continue;
                }

                try {
                    // Localize current time to the user's specific timezone to verify if it's their call time
                    const userDate = new Intl.DateTimeFormat('en-US', {
                        timeZone: schedule.timezone,
                        weekday: 'short', // e.g., "Mon"
                        hour: 'numeric',
                        minute: '2-digit',
                        hour12: true // e.g., "8:00 AM"
                    }).format(now);

                    const [weekdaySection, timeSection] = userDate.split(', ');

                    // Does the user want a call on this day?
                    if (!schedule.days_of_week.includes(weekdaySection)) {
                        continue;
                    }

                    // Does the current time match their configured 15-min slot exactly?
                    // Handle edge cases formatting differences like "8:00 AM" vs "8:00 AM"
                    const normalizedCurrentTime = timeSection.replace(/\u202F/g, ' ').toUpperCase();
                    const normalizedScheduledTime = schedule.time_slot.toUpperCase();

                    if (normalizedCurrentTime !== normalizedScheduledTime) {
                        continue;
                    }

                    // Prevent duplicate calls if one already processed recently (10 minute cooldown) 
                    const tenMinsAgo = new Date(now.getTime() - 10 * 60000);
                    const recentCall = await prisma.call.findFirst({
                        where: {
                            user_id: schedule.user_id,
                            created_at: { gte: tenMinsAgo }
                        }
                    });

                    if (recentCall) continue;

                    // ENFORCE LIMITS
                    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
                    const callsThisMonth = await prisma.call.count({
                        where: {
                            user_id: schedule.user.id,
                            created_at: { gte: firstDayOfMonth }
                        }
                    });

                    const isPro = schedule.user.subscription_tier === "pro";
                    const maxCalls = isPro ? 8 : 7; // Temporarily increased for testing

                    if (callsThisMonth >= maxCalls) {
                        console.log(`[initiateLanguageCalls] Skipping user ${schedule.user.id} - monthly limit reached.`);
                        continue;
                    }

                    // Trigger the Retell phone call!
                    await initiateCall(
                        schedule.user_id, 
                        schedule.user.phone_number, 
                        schedule.user.target_language,
                        schedule.user.target_accent || "Standard",
                        schedule.user.proficiency || "Beginner",
                        schedule.user.full_name || "Student"
                    );
                    triggered++;
                    console.log(`[initiateLanguageCalls] Triggered call for user ${schedule.user_id}`);

                } catch (err) {
                    console.error(`[initiateLanguageCalls] Error processing schedule ${schedule.id}:`, err);
                }
            }

            return { triggered };
        });
    }
);
