"use client";

import { useEffect } from "react";
import { BarChart3 } from "lucide-react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface SEOAnalysisErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function SEOAnalysisError({
    error,
    reset,
}: SEOAnalysisErrorProps) {
    useEffect(() => {
        console.error("[SEO_ANALYSIS_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    icon={BarChart3}
                    title="Couldn't load SEO analysis"
                    description="Something went wrong while analyzing this page. Please try again, or return to SEO pages."
                    error={error}
                    onRetry={reset}
                    actionLabel="Back to SEO Pages"
                    actionHref="/workspace/seo/pages"
                />
            </div>
        </div>
    );
}
