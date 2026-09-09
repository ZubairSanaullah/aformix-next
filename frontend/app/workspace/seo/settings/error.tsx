"use client";

import { useEffect } from "react";
import { Settings } from "lucide-react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface SEOSettingsErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function SEOSettingsError({
    error,
    reset,
}: SEOSettingsErrorProps) {
    useEffect(() => {
        console.error("[SEO_SETTINGS_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    icon={Settings}
                    title="Couldn't load SEO settings"
                    description="Something went wrong while loading your SEO settings. Please try again, or return to SEO overview."
                    error={error}
                    onRetry={reset}
                    actionLabel="Back to SEO"
                    actionHref="/workspace/seo"
                />
            </div>
        </div>
    );
}
