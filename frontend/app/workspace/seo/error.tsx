"use client";

import { useEffect } from "react";
import { Globe } from "lucide-react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface SEODashboardErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function SEODashboardError({
    error,
    reset,
}: SEODashboardErrorProps) {
    useEffect(() => {
        console.error("[SEO_DASHBOARD_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    icon={Globe}
                    title="Couldn't load SEO dashboard"
                    description="Something went wrong while loading SEO data. Please try again, or return to the workspace overview."
                    error={error}
                    onRetry={reset}
                    actionLabel="Workspace Dashboard"
                    actionHref="/workspace"
                />
            </div>
        </div>
    );
}
