import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
    return (
        <div
            className="flex items-center justify-center px-4"
            style={{ minHeight: "100vh", backgroundColor: "var(--midnight, #1A1208)" }}
        >
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <h1
                        style={{
                            fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                            color: "var(--cream, #F5EDD8)",
                            fontSize: "36px",
                            marginBottom: "8px",
                            fontWeight: "700",
                        }}
                    >
                        Start speaking today
                    </h1>
                    <p style={{ color: "var(--text-dim, #9A8A72)" }}>
                        Create your account — the AI calls you at your time, every time.
                    </p>
                </div>
                <SignUp
                    appearance={{
                        variables: {
                            colorBackground: "#2C2015",
                            colorInputBackground: "#1A1208",
                            colorInputText: "#F0E6CC",
                            colorText: "#F0E6CC",
                            colorTextSecondary: "#9A8A72",
                            colorPrimary: "#E8673A",
                            colorDanger: "#E84040",
                            borderRadius: "4px",
                            fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                        },
                        elements: {
                            card: "shadow-none border border-white/10",
                            headerTitle: "font-playfair text-[#F5EDD8]",
                            formButtonPrimary: "bg-[#E8673A] hover:bg-[#FF7A4A]",
                        },
                    }}
                />
            </div>
        </div>
    );
}
