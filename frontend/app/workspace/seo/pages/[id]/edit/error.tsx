"use client";

import { useEffect } from "react";
import { FileText } from "lucide-react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface EditSEOPageErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function EditSEOPageError({
    error,
    reset,
}: EditSEOPageErrorProps) {
    useEffect(() => {
        console.error("[EDIT_SEO_PAGE_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    icon={FileText}
                    title="Couldn't load SEO page editor"
                    description="Something went wrong while loading this page editor. Please try again, or return to SEO pages."
                    error={error}
                    onRetry={reset}
                    actionLabel="Back to SEO Pages"
                    actionHref="/workspace/seo/pages"
                />
            </div>
        </div>
    );
}
