"use client";

import { useEffect } from "react";
import { FolderTree } from "lucide-react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface CategoriesModuleErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function CategoriesModuleError({
    error,
    reset,
}: CategoriesModuleErrorProps) {
    useEffect(() => {
        console.error("[CATEGORIES_MODULE_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    icon={FolderTree}
                    title="Couldn't load Categories"
                    description="An unexpected error occurred while loading post categories. Please try again, or return to the categories overview."
                    error={error}
                    onRetry={reset}
                    actionLabel="Back to Categories"
                    actionHref="/workspace/categories"
                />
            </div>
        </div>
    );
}
