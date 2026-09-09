"use client";

import { useEffect } from "react";
import { BookOpen } from "lucide-react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface NewArticleErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function NewArticleError({
    error,
    reset,
}: NewArticleErrorProps) {
    useEffect(() => {
        console.error("[NEW_ARTICLE_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    icon={BookOpen}
                    title="Couldn't initialize article creator"
                    description="We couldn't initialize the new article form. Please try again, or return to the Knowledge Base."
                    error={error}
                    onRetry={reset}
                    actionLabel="Knowledge Base"
                    actionHref="/workspace/knowledge"
                />
            </div>
        </div>
    );
}
