import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
    return (
        <div className="min-h-screen bg-[#0f0e17] flex items-center justify-center px-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold mb-2">Start speaking today</h1>
                    <p className="text-zinc-400">
                        Create your account — the AI calls you at your time, every time.
                    </p>
                </div>
                <SignUp
                    appearance={{
                        elements: {
                            rootBox: "w-full",
                            card: "bg-[#1e1c2d] border border-white/10 shadow-2xl rounded-2xl",
                            headerTitle: "text-white",
                            headerSubtitle: "text-zinc-400",
                            formButtonPrimary:
                                "bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white",
                            formFieldInput:
                                "bg-[#0f0e17] border-white/10 text-white placeholder-zinc-600",
                            formFieldLabel: "text-zinc-300",
                            identityPreviewText: "text-white",
                            identityPreviewEditButtonIcon: "text-zinc-400",
                            footerActionLink: "text-indigo-400 hover:text-indigo-300",
                            dividerLine: "bg-white/10",
                            dividerText: "text-zinc-500",
                        },
                    }}
                />
            </div>
        </div>
    );
}
