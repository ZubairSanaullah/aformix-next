"use client";

import { useEffect } from "react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface WorkspaceRootErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function WorkspaceRootError({
    error,
    reset,
}: WorkspaceRootErrorProps) {
    useEffect(() => {
        console.error("[WORKSPACE_ROOT_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[60vh] items-center justify-center p-4">
            <div className="w-full max-w-lg">
                <WorkspaceErrorState
                    title="Something went wrong in the workspace"
                    description="An unexpected error occurred while loading this page. Your workspace session is still active — try again or return to the main dashboard."
                    error={error}
                    onRetry={reset}
                    actionLabel="Workspace Dashboard"
                    actionHref="/workspace"
                />
            </div>
        </div>
    );
}
