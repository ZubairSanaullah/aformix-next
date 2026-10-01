import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/constants/seo";

export const metadata: Metadata = {
    title: {
        absolute: `Reset Password | ${SITE_NAME}`,
    },
    alternates: {
        canonical: `${SITE_URL}/reset-password`,
    },
    openGraph: {
        url: `${SITE_URL}/reset-password`,
    },
    robots: {
        index: false,
        follow: false,
    },
};

export default function ResetPasswordLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
