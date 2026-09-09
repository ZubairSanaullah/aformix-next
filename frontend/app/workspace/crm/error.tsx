"use client";

import { useEffect } from "react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface CRMModuleErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function CRMModuleError({ error, reset }: CRMModuleErrorProps) {
    useEffect(() => {
        console.error("[CRM_MODULE_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    title="Couldn't load CRM data"
                    description="Something went wrong while loading this CRM section. Your data is safe. Please try again, or return to the CRM overview."
                    error={error}
                    onRetry={reset}
                    actionLabel="Back to CRM"
                    actionHref="/workspace/crm"
                />
            </div>
        </div>
    );
}
