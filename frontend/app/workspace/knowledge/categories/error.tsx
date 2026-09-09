"use client";

import { useEffect } from "react";
import { FolderTree } from "lucide-react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface KnowledgeCategoriesErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function KnowledgeCategoriesError({
    error,
    reset,
}: KnowledgeCategoriesErrorProps) {
    useEffect(() => {
        console.error("[KNOWLEDGE_CATEGORIES_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    icon={FolderTree}
                    title="Couldn't load Knowledge Categories"
                    description="We couldn't load your categories. Please try again, or return to Knowledge Base."
                    error={error}
                    onRetry={reset}
                    actionLabel="Knowledge Base"
                    actionHref="/workspace/knowledge"
                />
            </div>
        </div>
    );
}
