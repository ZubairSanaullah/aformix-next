import { WorkspaceCard, WorkspacePageHeader, WorkspaceSkeleton } from "@/components/workspace/ui";

export default function TasksLoading() {
    return (
        <div className="space-y-6">
            <WorkspacePageHeader
                title="Tasks"
                description="Organize, track, and complete your tasks."
            />

            {/* Status overview cards */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <WorkspaceCard key={i} padding="md">
                        <div className="space-y-2">
                            <WorkspaceSkeleton className="h-3 w-16" />
                            <WorkspaceSkeleton className="h-6 w-10" />
                        </div>
                    </WorkspaceCard>
                ))}
            </div>

            {/* Filters Bar Skeleton */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <WorkspaceSkeleton className="h-10 w-full sm:w-72 rounded-xl" />
                <div className="flex gap-2">
                    <WorkspaceSkeleton className="h-10 w-28 rounded-xl" />
                    <WorkspaceSkeleton className="h-10 w-28 rounded-xl" />
                </div>
            </div>

            {/* Task Table Skeleton */}
            <WorkspaceCard padding="none">
                <div className="divide-y divide-[var(--workspace-border)]">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="flex items-center gap-4 px-4 py-3.5">
                            <WorkspaceSkeleton className="h-4 w-4 rounded shrink-0" />
                            <div className="flex-1 space-y-1.5">
                                <WorkspaceSkeleton className="h-4 w-48" />
                                <WorkspaceSkeleton className="h-3 w-32" />
                            </div>
                            <WorkspaceSkeleton className="h-6 w-20 rounded-full" />
                            <WorkspaceSkeleton className="h-6 w-16 rounded-full" />
                            <WorkspaceSkeleton className="h-4 w-24" />
                            <WorkspaceSkeleton className="h-8 w-8 rounded-lg" />
                        </div>
                    ))}
                </div>
            </WorkspaceCard>
        </div>
    );
}
