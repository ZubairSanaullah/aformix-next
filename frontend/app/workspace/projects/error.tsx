"use client";

import { useEffect } from "react";
import { FolderGit2 } from "lucide-react";
import { WorkspaceErrorState } from "@/components/workspace/ui";

interface ProjectsErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function ProjectsError({ error, reset }: ProjectsErrorProps) {
    useEffect(() => {
        console.error("[PROJECTS_MODULE_ERROR]", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] items-center justify-center p-4">
            <div className="w-full max-w-md">
                <WorkspaceErrorState
                    icon={FolderGit2}
                    title="Couldn't load Projects"
                    description="We couldn't load this part of Projects. Please try again, or head back to the Projects overview."
                    error={error}
                    onRetry={reset}
                    actionLabel="Back to Projects"
                    actionHref="/workspace/projects"
                />
            </div>
        </div>
    );
}
