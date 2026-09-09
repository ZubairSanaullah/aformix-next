"use client";

import { useEffect } from "react";
import { Search } from "lucide-react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface SearchModuleErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function SearchModuleError({
    error,
    reset,
}: SearchModuleErrorProps) {
    useEffect(() => {
        console.error("[SEARCH_MODULE_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    icon={Search}
                    title="Couldn't execute search"
                    description="Something went wrong while searching across workspace records. Please try again, or return to the main dashboard."
                    error={error}
                    onRetry={reset}
                    actionLabel="Workspace Dashboard"
                    actionHref="/workspace"
                />
            </div>
        </div>
    );
}
