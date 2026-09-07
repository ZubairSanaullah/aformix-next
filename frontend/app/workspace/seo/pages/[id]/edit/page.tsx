import { notFound, redirect } from "next/navigation";

import { requireAdmin, isAuthorizationError } from "@/lib/auth/authorization";
import { AccessRestricted } from "@/components/workspace/ui";

import WorkspacePageHeader from "@/components/workspace/ui/WorkspacePageHeader";

import { getSEOPageById } from "@/lib/services/seo/pages";
import { deserializeSEOKeywords, type SEOPageInput } from "@/lib/validations/seo";

import EditSEOPageClient from "@/components/workspace/seo/pages/EditSEOPageClient";

interface EditSEOPagePageProps {
    params: Promise<{ id: string }>;
}

export default async function EditSEOPagePage({
    params,
}: EditSEOPagePageProps) {
    try {
        await requireAdmin();
    } catch (error) {
        if (isAuthorizationError(error)) {
            if (error.status === 401) redirect("/login");
            return (
                <AccessRestricted
                    title="Edit SEO Page"
                    description="Update SEO page configuration and metadata."
                    message="Only administrators can edit SEO pages."
                />
            );
        }
        throw error;
    }

    const { id } = await params;

    const page = await getSEOPageById(id);

    if (!page) {
        notFound();
    }

    const defaultValues: Partial<SEOPageInput> = {
        path: page.path,
        title: page.title ?? "",
        description: page.description ?? "",
        keywords: deserializeSEOKeywords(page.keywords),
        canonicalUrl: page.canonical ?? "",
        noIndex: page.noIndex,
        noFollow: page.noFollow,
        ogTitle: page.ogTitle ?? "",
        ogDescription: page.ogDescription ?? "",
        ogImage: page.ogImage ?? "",
    };

    return (
        <div className="space-y-6">
            <WorkspacePageHeader
                title="Edit SEO Page"
                description={`Update metadata for ${page.path}`}
                breadcrumbs={[
                    { label: "SEO", href: "/workspace/seo" },
                    { label: "Pages", href: "/workspace/seo/pages" },
                    { label: page.path },
                ]}
            />

            <EditSEOPageClient pageId={page.id} defaultValues={defaultValues} />
        </div>
    );
}
