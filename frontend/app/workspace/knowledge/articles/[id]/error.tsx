"use client";

import { useEffect } from "react";
import { BookOpen } from "lucide-react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface ArticleDetailErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function ArticleDetailError({
    error,
    reset,
}: ArticleDetailErrorProps) {
    useEffect(() => {
        console.error("[ARTICLE_DETAIL_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    icon={BookOpen}
                    title="Couldn't load this article"
                    description="We couldn't load the requested knowledge article. Please try again, or return to the articles list."
                    error={error}
                    onRetry={reset}
                    actionLabel="All Articles"
                    actionHref="/workspace/knowledge"
                />
            </div>
        </div>
    );
}
