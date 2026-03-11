import { ReactNode } from "react";
import Navbar from "./Navbar";

interface DashboardLayoutProps {
    children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
    return (
        <div className="min-h-screen bg-[var(--midnight)] text-[var(--cream)] font-sans">
            <Navbar />
            <main className="max-w-[1200px] mx-auto px-6 py-10">
                {children}
            </main>
        </div>
    );
}
