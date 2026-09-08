import { WorkspaceCard, WorkspacePageHeader, WorkspaceSkeleton } from "@/components/workspace/ui";

export default function MediaLoading() {
    return (
        <div className="space-y-6">
            <WorkspacePageHeader
                title="Media Library"
                description="Upload, organize, and manage your media assets."
            />

            <div className="flex flex-col gap-6 lg:flex-row">
                {/* Folder Sidebar Skeleton */}
                <div className="w-full lg:w-64 shrink-0">
                    <WorkspaceCard padding="md" className="space-y-3">
                        <div className="flex items-center justify-between">
                            <WorkspaceSkeleton className="h-4 w-16" />
                            <WorkspaceSkeleton className="h-6 w-6 rounded" />
                        </div>
                        <div className="space-y-1.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <div key={i} className="flex items-center gap-2.5 rounded-lg p-2">
                                    <WorkspaceSkeleton className="h-4 w-4 rounded" />
                                    <WorkspaceSkeleton className="h-3.5 flex-1" />
                                    <WorkspaceSkeleton className="h-3 w-6" />
                                </div>
                            ))}
                        </div>
                    </WorkspaceCard>
                </div>

                {/* Media Grid Skeleton */}
                <div className="flex-1 space-y-4">
                    {/* Toolbar / Search */}
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <WorkspaceSkeleton className="h-10 w-full sm:w-64 rounded-xl" />
                        <div className="flex gap-2">
                            <WorkspaceSkeleton className="h-10 w-28 rounded-xl" />
                            <WorkspaceSkeleton className="h-10 w-28 rounded-xl" />
                        </div>
                    </div>

                    {/* Dropzone Skeleton */}
                    <div className="h-28 rounded-2xl border-2 border-dashed border-[var(--workspace-border)] flex flex-col items-center justify-center gap-2">
                        <WorkspaceSkeleton className="h-8 w-8 rounded-full" />
                        <WorkspaceSkeleton className="h-3.5 w-48" />
                    </div>

                    {/* Assets Grid */}
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
                        {Array.from({ length: 12 }).map((_, i) => (
                            <WorkspaceCard key={i} padding="none" className="overflow-hidden">
                                <WorkspaceSkeleton className="aspect-square w-full" />
                                <div className="p-2.5 space-y-1.5">
                                    <WorkspaceSkeleton className="h-3 w-3/4" />
                                    <WorkspaceSkeleton className="h-2.5 w-1/2" />
                                </div>
                            </WorkspaceCard>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
