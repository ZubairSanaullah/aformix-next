"use client";

import { useEffect } from "react";
import { FileText } from "lucide-react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface SEOPagesListErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function SEOPagesListError({
    error,
    reset,
}: SEOPagesListErrorProps) {
    useEffect(() => {
        console.error("[SEO_PAGES_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    icon={FileText}
                    title="Couldn't load SEO pages"
                    description="Something went wrong while loading your tracked SEO pages. Please try again, or return to SEO overview."
                    error={error}
                    onRetry={reset}
                    actionLabel="Back to SEO"
                    actionHref="/workspace/seo"
                />
            </div>
        </div>
    );
}
