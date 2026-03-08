import { NextRequest, NextResponse } from "next/server";

/**
 * DEVELOPMENT NOTE:
 * This middleware currently runs as a simple passthrough for all routes.
 *
 * Once you add your real Clerk keys to .env.local, replace this file with:
 *
 * import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
 * const isPublicRoute = createRouteMatcher(["/", "/sign-in(.*)", "/sign-up(.*)", "/api/webhooks(.*)"]);
 * export default clerkMiddleware(async (auth, request) => {
 *   if (!isPublicRoute(request)) await auth.protect();
 * });
 * export const config = { matcher: ["/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)", "/(api|trpc)(.*)"] };
 */

const PROTECTED_PREFIXES = [
    "/dashboard",
    "/onboarding",
    "/schedule",
    "/calls",
    "/progress",
    "/vocabulary",
    "/settings",
];

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Allow all public routes
    const isProtected = PROTECTED_PREFIXES.some((prefix) =>
        pathname.startsWith(prefix)
    );

    if (isProtected) {
        // Redirect to sign-in until Clerk is configured
        const signInUrl = new URL("/sign-in", request.url);
        signInUrl.searchParams.set("redirect_url", pathname);
        return NextResponse.redirect(signInUrl);
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
        "/(api|trpc)(.*)",
    ],
};
