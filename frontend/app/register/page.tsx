import type { Metadata } from "next";
import Link from "next/link";
import RegisterForm from "./RegisterForm";
import { SITE_NAME, SITE_URL } from "@/constants/seo";

export const metadata: Metadata = {
    title: {
        absolute: `Register | ${SITE_NAME}`,
    },
    description: "Create an account with Aformix",
    alternates: {
        canonical: `${SITE_URL}/register`,
    },
    openGraph: {
        url: `${SITE_URL}/register`,
    },
    robots: {
        index: false,
        follow: false,
    },
};

export const dynamic = "force-dynamic";

export default function RegisterPage() {
    const isRegistrationOpen = process.env.ALLOW_PUBLIC_REGISTRATION === "true";

    if (!isRegistrationOpen) {
        return (
            <div className="flex min-h-screen items-center justify-center px-4 py-12">
                <div className="w-full max-w-md text-center p-8 rounded-2xl border border-[var(--color-border)] glass-effect">
                    <h1 className="text-2xl font-bold text-[var(--color-text)] mb-4">Registration</h1>
                    <p className="text-[var(--color-text-muted)] text-base mb-6">
                        Registration is currently closed.
                    </p>
                    <Link
                        href="/login"
                        className="inline-flex items-center justify-center rounded-full border border-[var(--color-border)] glass-effect px-6 py-2.5 text-sm font-semibold text-[var(--color-text)] transition-all hover:bg-[var(--color-primary)] hover:text-white"
                    >
                        Return to Sign In
                    </Link>
                </div>
            </div>
        );
    }

    return <RegisterForm />;
}