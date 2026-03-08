import { NextRequest, NextResponse } from "next/server";
import { Webhook } from "svix";
import { WebhookEvent } from "@clerk/nextjs/server";
import { supabaseAdmin } from "@/lib/supabase-server";

/**
 * Clerk webhook handler
 * Listens for user.created events and syncs the user to Supabase.
 * Set webhook URL in Clerk dashboard: https://your-domain.com/api/webhooks/clerk
 * Required event: user.created
 */
export async function POST(req: NextRequest) {
    const webhookSecret = process.env.CLERK_WEBHOOK_SECRET;

    if (!webhookSecret) {
        console.error("CLERK_WEBHOOK_SECRET is not set");
        return NextResponse.json(
            { error: "Webhook secret not configured" },
            { status: 500 }
        );
    }

    // Get the Svix headers for verification
    const svixId = req.headers.get("svix-id");
    const svixTimestamp = req.headers.get("svix-timestamp");
    const svixSignature = req.headers.get("svix-signature");

    if (!svixId || !svixTimestamp || !svixSignature) {
        return NextResponse.json(
            { error: "Missing svix headers" },
            { status: 400 }
        );
    }

    const body = await req.text();

    // Verify the webhook
    const wh = new Webhook(webhookSecret);
    let event: WebhookEvent;

    try {
        event = wh.verify(body, {
            "svix-id": svixId,
            "svix-timestamp": svixTimestamp,
            "svix-signature": svixSignature,
        }) as WebhookEvent;
    } catch (err) {
        console.error("Webhook verification failed:", err);
        return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    // Handle user.created
    if (event.type === "user.created") {
        const { id: clerkId, phone_numbers, first_name, last_name } = event.data;

        // Extract primary phone number
        const primaryPhone = phone_numbers?.find(
            (p) => p.id === event.data.primary_phone_number_id
        );
        const phoneNumber = primaryPhone?.phone_number;

        if (!phoneNumber) {
            // User signed up with email — skip for now (phone-first product)
            return NextResponse.json({ message: "No phone number, skipping" });
        }

        const fullName =
            [first_name, last_name].filter(Boolean).join(" ") || null;

        const { error } = await supabaseAdmin.from("users").insert({
            clerk_id: clerkId,
            phone_number: phoneNumber,
            full_name: fullName,
            target_language: "spanish", // default — updated in onboarding
        });

        if (error) {
            console.error("Supabase insert error:", error);
            return NextResponse.json(
                { error: "Failed to create user in database" },
                { status: 500 }
            );
        }

        console.log(`✅ User synced to Supabase: ${clerkId}`);
    }

    return NextResponse.json({ success: true });
}
