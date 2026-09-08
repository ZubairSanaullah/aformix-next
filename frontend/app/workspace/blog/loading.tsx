import { WorkspaceCard, WorkspacePageHeader, WorkspaceSkeleton } from "@/components/workspace/ui";

export default function BlogLoading() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <WorkspacePageHeader
                    title="Blog Posts"
                    description="Manage and publish your blog articles."
                />
                <div className="flex gap-2">
                    <WorkspaceSkeleton className="h-9 w-20 rounded-lg" />
                    <WorkspaceSkeleton className="h-9 w-28 rounded-lg" />
                </div>
            </div>

            {/* Filters Bar Skeleton */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <WorkspaceSkeleton className="h-10 w-full sm:w-80 rounded-xl" />
                <div className="flex flex-wrap gap-2">
                    <WorkspaceSkeleton className="h-10 w-32 rounded-xl" />
                    <WorkspaceSkeleton className="h-10 w-28 rounded-xl" />
                    <WorkspaceSkeleton className="h-10 w-28 rounded-xl" />
                </div>
            </div>

            {/* Posts Table Skeleton */}
            <WorkspaceCard padding="none">
                <div className="divide-y divide-[var(--workspace-border)]">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="flex items-center gap-4 px-4 py-4">
                            <WorkspaceSkeleton className="h-4 w-4 rounded shrink-0" />
                            <WorkspaceSkeleton className="h-12 w-16 rounded-lg shrink-0" />
                            <div className="flex-1 space-y-1.5">
                                <WorkspaceSkeleton className="h-4 w-64 max-w-full" />
                                <WorkspaceSkeleton className="h-3 w-40" />
                            </div>
                            <WorkspaceSkeleton className="h-6 w-20 rounded-full" />
                            <WorkspaceSkeleton className="h-4 w-24" />
                            <div className="flex gap-1">
                                <WorkspaceSkeleton className="h-8 w-8 rounded-lg" />
                                <WorkspaceSkeleton className="h-8 w-8 rounded-lg" />
                            </div>
                        </div>
                    ))}
                </div>
            </WorkspaceCard>
        </div>
    );
}
