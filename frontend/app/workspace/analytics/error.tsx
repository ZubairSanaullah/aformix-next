"use client";

import { useEffect } from "react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface AnalyticsModuleErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function AnalyticsModuleError({
    error,
    reset,
}: AnalyticsModuleErrorProps) {
    useEffect(() => {
        console.error("[ANALYTICS_MODULE_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    title="Couldn't load Analytics"
                    description="Something went wrong while aggregating metrics. Please try again, or return to the analytics overview."
                    error={error}
                    onRetry={reset}
                    actionLabel="Back to Analytics"
                    actionHref="/workspace/analytics"
                />
            </div>
        </div>
    );
}
