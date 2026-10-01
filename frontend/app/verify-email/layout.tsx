import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/constants/seo";

export const metadata: Metadata = {
    title: {
        absolute: `Verify Email | ${SITE_NAME}`,
    },
    alternates: {
        canonical: `${SITE_URL}/verify-email`,
    },
    openGraph: {
        url: `${SITE_URL}/verify-email`,
    },
    robots: {
        index: false,
        follow: false,
    },
};

export default function VerifyEmailLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
