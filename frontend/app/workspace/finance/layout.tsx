import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { requireAdmin, isAuthorizationError } from "@/lib/auth/authorization";
import { AccessRestricted } from "@/components/workspace/ui";

export default async function FinanceLayout({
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
                    title="Finance"
                    description="Manage financial records, track income and expenses."
                    message="Only administrators can access the Finance module."
                />
            );
        }
        throw error;
    }

    return <>{children}</>;
}
