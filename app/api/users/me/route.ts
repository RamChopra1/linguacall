import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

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
    } catch (err) {
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}

export async function PATCH(req: Request) {
    try {
        const { userId: clerkId } = await auth();
        if (!clerkId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const body = await req.json();
        const { phone_number, subscription_tier } = body;

        if (!phone_number && !subscription_tier) {
            return NextResponse.json({ error: "Missing fields" }, { status: 400 });
        }

        const dataToUpdate: any = {};
        if (phone_number) dataToUpdate.phone_number = phone_number;
        if (subscription_tier) dataToUpdate.subscription_tier = subscription_tier;

        const user = await prisma.user.update({
            where: { clerk_id: clerkId },
            data: dataToUpdate
        });

        return NextResponse.json({ user }, { status: 200 });
    } catch (err) {
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}
