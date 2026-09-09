"use client";

import { useEffect } from "react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface MediaModuleErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function MediaModuleError({
    error,
    reset,
}: MediaModuleErrorProps) {
    useEffect(() => {
        console.error("[MEDIA_MODULE_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    title="Couldn't load Media Library"
                    description="An unexpected error occurred while loading media assets. Please try again, or return to the media overview."
                    error={error}
                    onRetry={reset}
                    actionLabel="Back to Media"
                    actionHref="/workspace/media"
                />
            </div>
        </div>
    );
}
