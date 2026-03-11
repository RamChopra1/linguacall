import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { stripe } from "@/lib/stripe";

export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
    try {
        const { userId: clerkId } = await auth();

        if (!clerkId) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const user = await prisma.user.findUnique({
            where: { clerk_id: clerkId }
        });

        if (!user || !user.stripe_customer_id) {
            return NextResponse.json({ error: "No active subscription found" }, { status: 404 });
        }

        const origin = req.headers.get("origin") || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

        const portalSession = await stripe.billingPortal.sessions.create({
            customer: user.stripe_customer_id,
            return_url: `${origin}/settings`,
        });

        return NextResponse.json({ url: portalSession.url });
    } catch (err: unknown) {
        console.error("[POST /api/stripe/portal]", err);
        return NextResponse.json({ error: "Failed to create portal session" }, { status: 500 });
    }
}
