import type { Metadata } from "next";
import "@/styles/login.css";

export const metadata: Metadata = {
    alternates: {
        canonical: "https://www.aformix.com/login",
    },
    robots: {
        index: false,
        follow: false,
    },
};

export default function LoginLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
