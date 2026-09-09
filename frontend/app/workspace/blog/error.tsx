"use client";

import { useEffect } from "react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface BlogModuleErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function BlogModuleError({
    error,
    reset,
}: BlogModuleErrorProps) {
    useEffect(() => {
        console.error("[BLOG_MODULE_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    title="Couldn't load Blog posts"
                    description="Something went wrong while loading this blog section. Please try again, or return to the blog overview."
                    error={error}
                    onRetry={reset}
                    actionLabel="Back to Blog"
                    actionHref="/workspace/blog"
                />
            </div>
        </div>
    );
}
