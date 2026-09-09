"use client";

import { useEffect } from "react";
import { Tag } from "lucide-react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface TagsModuleErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function TagsModuleError({
    error,
    reset,
}: TagsModuleErrorProps) {
    useEffect(() => {
        console.error("[TAGS_MODULE_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    icon={Tag}
                    title="Couldn't load Tags"
                    description="An unexpected error occurred while loading post tags. Please try again, or return to the tags overview."
                    error={error}
                    onRetry={reset}
                    actionLabel="Back to Tags"
                    actionHref="/workspace/tags"
                />
            </div>
        </div>
    );
}
