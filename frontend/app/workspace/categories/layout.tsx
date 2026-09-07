import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { requireAdmin, isAuthorizationError } from "@/lib/auth/authorization";
import { AccessRestricted } from "@/components/workspace/ui";

export default async function CategoriesLayout({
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
                    title="Categories"
                    description="Organize content categories across your workspace."
                    message="Only administrators can access Category management."
                />
            );
        }
        throw error;
    }

    return <>{children}</>;
}
