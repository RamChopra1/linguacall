"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useUser } from "@clerk/nextjs";
import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { UserProfile, CallSchedule } from "@/types/user";

export default function SettingsPage() {
    const { user: clerkUser } = useUser();
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [schedule, setSchedule] = useState<CallSchedule | null>(null);
    const [isSaving, setIsSaving] = useState(false);
    const [phoneInput, setPhoneInput] = useState("");
    const [saveMessage, setSaveMessage] = useState("");

    // Load standard profile
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await fetch("/api/users/me");
                if (res.ok) {
                    const data = await res.json();
                    setProfile(data.user);
                    setPhoneInput(data.user.phone_number);
                    if (data.user.call_schedules?.length > 0) {
                        setSchedule(data.user.call_schedules[0]);
                    }
                }
            } catch (_err) {
                console.error(_err);
            }
        };
        fetchProfile();
    }, []);

    const handleSaveProfile = async () => {
        setIsSaving(true);
        setSaveMessage("");
        try {
            const res = await fetch("/api/users/me", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ phone_number: phoneInput })
            });
            const data = await res.json().catch(() => null);
            if (res.ok) {
                setProfile(data.user);
                setPhoneInput(data.user.phone_number);
                setSaveMessage("Profile saved successfully");
            } else {
                setSaveMessage(data?.error || "Error saving profile");
            }
        } catch {
            setSaveMessage("Error saving profile");
        }
        setIsSaving(false);
    };

    const handlePortal = async () => {
        try {
            const res = await fetch("/api/stripe/portal", { method: "POST" });
            const data = await res.json();
            if (data.url) window.location.href = data.url;
        } catch (_err) {
            console.error(_err);
        }
    };

    if (!profile) {
        return (
            <DashboardLayout>
                <div className="flex h-[40vh] items-center justify-center">
                    <div className="w-8 h-8 border-2 border-[var(--coral)] border-t-transparent rounded-full animate-spin" />
                </div>
            </DashboardLayout>
        );
    }

    const isPro = profile.subscription_tier === "pro";

    return (
        <DashboardLayout>
            <div className="max-w-3xl mx-auto">
                <h1 className="font-playfair text-4xl text-[var(--cream)] mb-10">Settings</h1>

                {/* Account Section */}
                <section className="mb-12">
                    <h2 className="font-playfair text-2xl text-[var(--cream)] mb-6 border-b border-white/10 pb-2">Account</h2>
                    <div className="bg-[var(--surface)] border border-white/5 rounded-xl p-6 flex flex-col gap-5">
                        <div className="flex flex-col md:flex-row gap-5">
                            <div className="flex-1">
                                <label className="block text-sm text-[var(--text-dim)] mb-1 font-medium">Name</label>
                                <input
                                    disabled
                                    value={clerkUser?.fullName || ""}
                                    className="w-full bg-black/20 border border-white/10 rounded-md py-2.5 px-3 text-[var(--cream)] opacity-70 cursor-not-allowed"
                                />
                            </div>
                            <div className="flex-1">
                                <label className="block text-sm text-[var(--text-dim)] mb-1 font-medium">Email</label>
                                <input
                                    disabled
                                    value={clerkUser?.primaryEmailAddress?.emailAddress || ""}
                                    className="w-full bg-black/20 border border-white/10 rounded-md py-2.5 px-3 text-[var(--cream)] opacity-70 cursor-not-allowed"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm text-[var(--text-dim)] mb-1 font-medium">Phone Number</label>
                            <input
                                value={phoneInput}
                                onChange={(e) => setPhoneInput(e.target.value)}
                                className="w-full bg-black/20 border border-white/10 rounded-md py-2.5 px-3 text-[var(--cream)] focus:outline-none focus:border-[var(--coral)] focus:ring-1 focus:ring-[var(--coral)] transition-all"
                            />
                        </div>

                        <div className="flex items-center gap-4 mt-2">
                            <button
                                onClick={handleSaveProfile}
                                disabled={isSaving || phoneInput === profile.phone_number}
                                className="bg-[var(--coral)] text-white px-5 py-2.5 rounded-md font-medium text-sm hover:bg-[#D55A30] transition-colors disabled:opacity-50"
                            >
                                {isSaving ? "Saving..." : "Save Changes"}
                            </button>
                            {saveMessage && (
                                <span className="text-sm text-[var(--text-dim)]">{saveMessage}</span>
                            )}
                        </div>
                    </div>
                </section>

                {/* Subscription Section */}
                <section className="mb-12">
                    <h2 className="font-playfair text-2xl text-[var(--cream)] mb-6 border-b border-white/10 pb-2">Subscription</h2>
                    <div className="bg-[var(--surface)] border border-white/5 rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <span className="text-[var(--cream)] font-medium text-lg">Current Plan</span>
                                <span className={`px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider ${isPro ? 'bg-[var(--coral)] text-white' : 'bg-white/10 text-[var(--text-dim)]'}`}>
                                    {isPro ? "Pro" : "Free"}
                                </span>
                            </div>
                            <p className="text-[var(--text-dim)] text-sm">
                                {isPro ? "You have access to all premium features and 8 monthly calls." : "You have access to basic features and 1 weekly call."}
                            </p>
                        </div>

                        {isPro ? (
                            <button onClick={handlePortal} className="shrink-0 border border-[var(--coral)] text-[var(--coral)] px-5 py-2.5 rounded-md font-medium text-sm hover:bg-[var(--coral)]/10 transition-colors">
                                Manage Subscription
                            </button>
                        ) : (
                            <Link href="/pricing" className="shrink-0 bg-[var(--coral)] text-white px-5 py-2.5 rounded-md font-medium text-sm hover:bg-[#D55A30] transition-colors text-center">
                                Upgrade to Pro
                            </Link>
                        )}
                    </div>
                </section>

                {/* Schedule Section */}
                <section className="mb-12">
                    <h2 className="font-playfair text-2xl text-[var(--cream)] mb-6 border-b border-white/10 pb-2">Practice Schedule</h2>
                    <div className="bg-[var(--surface)] border border-white/5 rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                        {schedule ? (
                            <div>
                                <p className="text-[var(--cream)] font-medium mb-1">
                                    Calls active on: <span className="text-[var(--coral)]">{schedule.days_of_week.join(", ")}</span>
                                </p>
                                <p className="text-[var(--text-dim)] text-sm">
                                    Agent dials out at {schedule.time_of_day_utc} (Timezone: {schedule.timezone})
                                </p>
                            </div>
                        ) : (
                            <p className="text-[var(--text-dim)] text-sm">No active schedule configured.</p>
                        )}

                        <Link href="/onboarding" className="shrink-0 border border-white/20 text-[var(--cream)] px-5 py-2.5 rounded-md font-medium text-sm hover:bg-white/5 transition-colors text-center">
                            Edit Schedule
                        </Link>
                    </div>
                </section>

                {/* Danger Zone */}
                <section>
                    <h2 className="font-playfair text-2xl text-[#E84040] mb-6 border-b border-white/10 pb-2">Danger Zone</h2>
                    <div className="bg-[#E84040]/5 border border-[#E84040]/20 rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                            <h3 className="text-[#E84040] font-medium mb-1 flex items-center gap-2">
                                <AlertCircle className="w-4 h-4" />
                                Delete Account
                            </h3>
                            <p className="text-[var(--text-dim)] text-sm">Permanently delete your account, call history, and vocabulary data.</p>
                        </div>
                        <button className="shrink-0 border border-[#E84040] text-[#E84040] px-5 py-2.5 rounded-md font-medium text-sm hover:bg-[#E84040]/10 transition-colors">
                            Delete Account
                        </button>
                    </div>
                </section>
            </div>
        </DashboardLayout>
    );
}
