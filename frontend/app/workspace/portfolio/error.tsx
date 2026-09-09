"use client";

import { useEffect } from "react";
import { Briefcase } from "lucide-react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface PortfolioErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function PortfolioError({ error, reset }: PortfolioErrorProps) {
    useEffect(() => {
        console.error("[PORTFOLIO_MODULE_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    icon={Briefcase}
                    title="Couldn't load Portfolio"
                    description="We couldn't load the portfolio dashboard. Please try again, or return to the workspace overview."
                    error={error}
                    onRetry={reset}
                    actionLabel="Workspace Dashboard"
                    actionHref="/workspace"
                />
            </div>
        </div>
    );
}