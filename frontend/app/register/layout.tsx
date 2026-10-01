import type { Metadata } from "next";

export const metadata: Metadata = {
    title: {
        absolute: "Register | Aformix",
    },
    description: "Create an account with Aformix",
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
