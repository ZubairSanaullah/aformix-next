import type { Metadata } from "next";
import "@/styles/register.css";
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

export default function RegisterLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
