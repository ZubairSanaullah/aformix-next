import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/constants/seo";

export const metadata: Metadata = {
    title: {
        absolute: `Forgot Password | ${SITE_NAME}`,
    },
    alternates: {
        canonical: `${SITE_URL}/forgot-password`,
    },
    openGraph: {
        url: `${SITE_URL}/forgot-password`,
    },
    robots: {
        index: false,
        follow: false,
    },
};

export default function ForgotPasswordLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
