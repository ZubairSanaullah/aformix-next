"use client";

import { useEffect } from "react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface FinanceModuleErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function FinanceModuleError({
    error,
    reset,
}: FinanceModuleErrorProps) {
    useEffect(() => {
        console.error("[FINANCE_MODULE_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    title="Couldn't load Finance data"
                    description="An unexpected error occurred while loading this finance page. Please try again, or return to the finance dashboard."
                    error={error}
                    onRetry={reset}
                    actionLabel="Back to Finance"
                    actionHref="/workspace/finance"
                />
            </div>
        </div>
    );
}
