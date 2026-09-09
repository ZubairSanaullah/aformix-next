"use client";

import { useEffect } from "react";
import { Briefcase } from "lucide-react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface EditPortfolioProjectErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function EditPortfolioProjectError({
    error,
    reset,
}: EditPortfolioProjectErrorProps) {
    useEffect(() => {
        console.error("[EDIT_PORTFOLIO_PROJECT_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    icon={Briefcase}
                    title="Couldn't load portfolio project"
                    description="We couldn't load this portfolio project editor. Please try again, or return to Portfolio."
                    error={error}
                    onRetry={reset}
                    actionLabel="Back to Portfolio"
                    actionHref="/workspace/portfolio"
                />
            </div>
        </div>
    );
}
