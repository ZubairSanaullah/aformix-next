import { redirect } from "next/navigation";

import { requireAdmin, isAuthorizationError } from "@/lib/auth/authorization";
import { AccessRestricted } from "@/components/workspace/ui";

import WorkspacePageHeader from "@/components/workspace/ui/WorkspacePageHeader";

import CreateSEOPageClient from "@/components/workspace/seo/pages/CreateSEOPageClient";

export default async function CreateSEOPagePage() {
    try {
        await requireAdmin();
    } catch (error) {
        if (isAuthorizationError(error)) {
            if (error.status === 401) redirect("/login");
            return (
                <AccessRestricted
                    title="New SEO Page"
                    description="Configure metadata, robots directives, and Open Graph tags for a page."
                    message="Only administrators can create SEO pages."
                />
            );
        }
        throw error;
    }

    return (
        <div className="space-y-6">
            <WorkspacePageHeader
                title="New SEO Page"
                description="Configure metadata, robots directives, and Open Graph tags for a page."
                breadcrumbs={[
                    { label: "SEO", href: "/workspace/seo" },
                    { label: "Pages", href: "/workspace/seo/pages" },
                    { label: "New" },
                ]}
            />

            <CreateSEOPageClient />
        </div>
    );
}
