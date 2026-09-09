"use client";

import { useEffect } from "react";
import { FileText } from "lucide-react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface CreateSEOPageErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function CreateSEOPageError({
    error,
    reset,
}: CreateSEOPageErrorProps) {
    useEffect(() => {
        console.error("[CREATE_SEO_PAGE_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    icon={FileText}
                    title="Couldn't load SEO page creator"
                    description="Something went wrong while initializing the SEO page tracker. Please try again, or return to SEO pages."
                    error={error}
                    onRetry={reset}
                    actionLabel="Back to SEO Pages"
                    actionHref="/workspace/seo/pages"
                />
            </div>
        </div>
    );
}
