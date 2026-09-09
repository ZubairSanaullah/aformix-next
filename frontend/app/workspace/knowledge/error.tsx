"use client";

import { useEffect } from "react";
import { BookOpen } from "lucide-react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface KnowledgeDashboardErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function KnowledgeDashboardError({
    error,
    reset,
}: KnowledgeDashboardErrorProps) {
    useEffect(() => {
        console.error("[KNOWLEDGE_DASHBOARD_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    icon={BookOpen}
                    title="Couldn't load Knowledge Base"
                    description="We couldn't load the Knowledge Base dashboard. Please try again, or return to the workspace overview."
                    error={error}
                    onRetry={reset}
                    actionLabel="Workspace Dashboard"
                    actionHref="/workspace"
                />
            </div>
        </div>
    );
}
