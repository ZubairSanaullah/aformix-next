"use client";

import { useEffect } from "react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface TasksModuleErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function TasksModuleError({
    error,
    reset,
}: TasksModuleErrorProps) {
    useEffect(() => {
        console.error("[TASKS_MODULE_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    title="Couldn't load Tasks"
                    description="An unexpected error occurred while loading your tasks. Please try again, or return to the tasks list."
                    error={error}
                    onRetry={reset}
                    actionLabel="Back to Tasks"
                    actionHref="/workspace/tasks"
                />
            </div>
        </div>
    );
}
