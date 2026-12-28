import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { normalizePhone } from "@/lib/phone";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
    try {
        const { userId: clerkId } = await auth();
        if (!clerkId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const user = await prisma.user.findUnique({
            where: { clerk_id: clerkId },
            include: { call_schedules: true }
        });

        if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

        return NextResponse.json({ user }, { status: 200 });
    } catch (_err: unknown) {
        console.error("[GET /api/users/me]", _err);
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}

export async function PATCH(req: Request) {
    try {
        const { userId: clerkId } = await auth();
        if (!clerkId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const body = await req.json();
        const phone_number = normalizePhone(body?.phone_number);

        // subscription_tier is deliberately not accepted here: only the Stripe webhook may change it.
        if (!phone_number) {
            return NextResponse.json(
                { error: "Enter a full phone number with country code, like +14165550123" },
                { status: 400 }
            );
        }

        const user = await prisma.user.update({
            where: { clerk_id: clerkId },
            data: { phone_number }
        });

        return NextResponse.json({ user }, { status: 200 });
    } catch (_err: unknown) {
        console.error("[PATCH /api/users/me]", _err);
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}
