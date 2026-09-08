import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { requireAdmin, isAuthorizationError } from "@/lib/auth/authorization";
import { AccessRestricted } from "@/components/workspace/ui";

export default async function AnalyticsLayout({
    children,
}: {
    children: ReactNode;
}) {
    try {
        await requireAdmin();
    } catch (error) {
        if (isAuthorizationError(error)) {
            if (error.status === 401) {
                redirect("/login");
            }
            return (
                <AccessRestricted
                    title="Analytics"
                    description="Business performance and insights across Aformix."
                    message="Only administrators can access the Analytics module."
                />
            );
        }
        throw error;
    }

    return <>{children}</>;
}
