import { WorkspaceCard, WorkspacePageHeader, WorkspaceSkeleton } from "@/components/workspace/ui";

export default function SchedulerLoading() {
    return (
        <div className="mx-auto w-full max-w-[1600px] space-y-6">
            <WorkspacePageHeader
                title="Scheduler"
                description="Manage meetings, calls, and appointments across your workspace."
                breadcrumbs={[{ label: "Scheduler" }]}
            />

            {/* Calendar Toolbar Skeleton */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                    <WorkspaceSkeleton className="h-9 w-20 rounded-lg" />
                    <WorkspaceSkeleton className="h-9 w-9 rounded-lg" />
                    <WorkspaceSkeleton className="h-9 w-9 rounded-lg" />
                    <WorkspaceSkeleton className="h-5 w-36 ml-2" />
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex rounded-lg border border-[var(--workspace-border)] p-1">
                        <WorkspaceSkeleton className="h-7 w-16 rounded-md" />
                        <WorkspaceSkeleton className="h-7 w-16 rounded-md ml-1" />
                        <WorkspaceSkeleton className="h-7 w-16 rounded-md ml-1" />
                    </div>
                    <WorkspaceSkeleton className="h-9 w-28 rounded-lg" />
                </div>
            </div>

            {/* Month/Week Grid Skeleton */}
            <WorkspaceCard padding="none" className="overflow-hidden">
                {/* Day column headers */}
                <div className="grid grid-cols-7 border-b border-[var(--workspace-border)] bg-[var(--workspace-background)]">
                    {Array.from({ length: 7 }).map((_, i) => (
                        <div key={i} className="py-2.5 text-center">
                            <WorkspaceSkeleton className="mx-auto h-3 w-8" />
                        </div>
                    ))}
                </div>

                {/* Calendar Cells */}
                <div className="grid grid-cols-7 divide-x divide-y divide-[var(--workspace-border)]">
                    {Array.from({ length: 28 }).map((_, i) => (
                        <div key={i} className="min-h-[100px] p-2 space-y-1.5">
                            <div className="flex justify-end">
                                <WorkspaceSkeleton className="h-3 w-4" />
                            </div>
                            {i % 3 === 0 && (
                                <WorkspaceSkeleton className="h-5 w-full rounded" />
                            )}
                            {i % 5 === 0 && (
                                <WorkspaceSkeleton className="h-5 w-4/5 rounded" />
                            )}
                        </div>
                    ))}
                </div>
            </WorkspaceCard>
        </div>
    );
}
