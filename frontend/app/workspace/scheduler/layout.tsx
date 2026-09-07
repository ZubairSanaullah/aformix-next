import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { requireAdmin, isAuthorizationError } from "@/lib/auth/authorization";
import { AccessRestricted } from "@/components/workspace/ui";

export default async function SchedulerLayout({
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
                    title="Scheduler"
                    description="Manage meetings, calls, and appointments across your workspace."
                    message="Only administrators can access the Scheduler module."
                />
            );
        }
        throw error;
    }

    return <>{children}</>;
}
