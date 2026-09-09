"use client";

import { useEffect } from "react";
import { BookOpen } from "lucide-react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface EditArticleErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function EditArticleError({
    error,
    reset,
}: EditArticleErrorProps) {
    useEffect(() => {
        console.error("[EDIT_ARTICLE_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    icon={BookOpen}
                    title="Couldn't load article editor"
                    description="We couldn't load the editor for this article. Please try again, or return to the Knowledge Base."
                    error={error}
                    onRetry={reset}
                    actionLabel="Knowledge Base"
                    actionHref="/workspace/knowledge"
                />
            </div>
        </div>
    );
}
