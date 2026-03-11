"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import CallRow from "@/components/calls/CallRow";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Call } from "@/types/call";

export default function CallsPage() {
    const [calls, setCalls] = useState<Call[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchCalls = async () => {
            try {
                const res = await fetch("/api/calls");
                if (res.ok) {
                    const json = await res.json();
                    setCalls(json.calls || []);
                }
            } catch (err) {
                console.error("Failed to load calls", err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchCalls();
    }, []);

    return (
        <DashboardLayout>
            <div className="mb-8">
                <Link href="/dashboard" className="text-[var(--text-dim)] hover:text-[var(--cream)] flex items-center gap-2 mb-6 w-fit transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    Back to Dashboard
                </Link>
                <h1 className="font-playfair text-4xl text-[var(--cream)]">Call History</h1>
            </div>

            {isLoading ? (
                <div className="flex h-[40vh] items-center justify-center">
                    <div className="w-8 h-8 border-2 border-[var(--coral)] border-t-transparent rounded-full animate-spin" />
                </div>
            ) : calls.length === 0 ? (
                <div className="bg-[var(--surface)] border border-white/5 rounded-xl p-10 text-center flex flex-col items-center">
                    <p className="text-[var(--cream)] text-lg mb-2">No calls completed yet</p>
                    <p className="text-[var(--text-dim)]">Your practice sessions will appear here.</p>
                </div>
            ) : (
                <div className="flex flex-col gap-1">
                    {calls.map((call) => (
                        <CallRow key={call.id} call={call} />
                    ))}
                </div>
            )}
        </DashboardLayout>
    );
}
