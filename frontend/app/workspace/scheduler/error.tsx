"use client";

import { useEffect } from "react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface SchedulerModuleErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function SchedulerModuleError({
    error,
    reset,
}: SchedulerModuleErrorProps) {
    useEffect(() => {
        console.error("[SCHEDULER_MODULE_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    title="Couldn't load Scheduler"
                    description="Something went wrong while loading scheduled events. Please try again, or return to the scheduler."
                    error={error}
                    onRetry={reset}
                    actionLabel="Back to Scheduler"
                    actionHref="/workspace/scheduler"
                />
            </div>
        </div>
    );
}
