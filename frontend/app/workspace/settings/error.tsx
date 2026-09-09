"use client";

import { useEffect } from "react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface SettingsModuleErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function SettingsModuleError({
    error,
    reset,
}: SettingsModuleErrorProps) {
    useEffect(() => {
        console.error("[SETTINGS_MODULE_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    title="Couldn't load Settings"
                    description="An unexpected error occurred while loading your workspace settings. Please try again, or return to the workspace dashboard."
                    error={error}
                    onRetry={reset}
                    actionLabel="Workspace Dashboard"
                    actionHref="/workspace"
                />
            </div>
        </div>
    );
}
