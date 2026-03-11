import { NextResponse } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import { stripe, PRO_PLAN } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
    try {
        const { userId: clerkId } = await auth();
        const clerkUser = await currentUser();

        if (!clerkId || !clerkUser) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const user = await prisma.user.findUnique({
            where: { clerk_id: clerkId }
        });

        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        if (user.subscription_tier === "pro") {
            return NextResponse.json({ alreadyPro: true }, { status: 200 });
        }

        const email = clerkUser.emailAddresses[0]?.emailAddress;
        if (!email) {
            return NextResponse.json({ error: "Email required" }, { status: 400 });
        }

        const origin = req.headers.get("origin") || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

        const checkoutSession = await stripe.checkout.sessions.create({
            mode: "subscription",
            payment_method_types: ["card"],
            line_items: [
                {
                    price: PRO_PLAN.priceId,
                    quantity: 1,
                },
            ],
            success_url: `${origin}/dashboard?upgraded=true`,
            cancel_url: `${origin}/pricing`,
            customer_email: email,
            metadata: {
                userId: clerkId, // Used by webhook to identify user
            },
        });

        if (!checkoutSession.url) {
            throw new Error("Could not create Stripe session");
        }

        return NextResponse.json({ url: checkoutSession.url });
    } catch (err: unknown) {
        console.error("[POST /api/stripe/checkout]", err);
        return NextResponse.json({ error: "Failed to create checkout session" }, { status: 500 });
    }
}
