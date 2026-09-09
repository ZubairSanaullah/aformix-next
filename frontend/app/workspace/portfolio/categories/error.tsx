"use client";

import { useEffect } from "react";
import { FolderTree } from "lucide-react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface PortfolioCategoriesErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function PortfolioCategoriesError({
    error,
    reset,
}: PortfolioCategoriesErrorProps) {
    useEffect(() => {
        console.error("[PORTFOLIO_CATEGORIES_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    icon={FolderTree}
                    title="Couldn't load Portfolio Categories"
                    description="We couldn't load portfolio categories. Please try again, or return to Portfolio."
                    error={error}
                    onRetry={reset}
                    actionLabel="Portfolio"
                    actionHref="/workspace/portfolio"
                />
            </div>
        </div>
    );
}