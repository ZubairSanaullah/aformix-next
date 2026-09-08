import { WorkspaceCard, WorkspaceSkeleton } from "@/components/workspace/ui";

export default function CRMLoading() {
    return (
        <div className="space-y-6">
            {/* Navigation pills skeleton */}
            <div className="flex flex-wrap gap-2">
                {Array.from({ length: 6 }).map((_, i) => (
                    <WorkspaceSkeleton key={i} className="h-8 w-24 rounded-lg" />
                ))}
            </div>

            {/* Header skeleton */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="space-y-2">
                    <WorkspaceSkeleton className="h-3 w-12" />
                    <WorkspaceSkeleton className="h-7 w-72" />
                    <WorkspaceSkeleton className="h-4 w-96 max-w-full" />
                </div>
                <WorkspaceSkeleton className="h-9 w-28 rounded-lg" />
            </div>

            {/* Metric Cards Skeleton */}
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <WorkspaceCard key={i} padding="md">
                        <div className="flex items-start justify-between">
                            <div className="space-y-2">
                                <WorkspaceSkeleton className="h-3 w-20" />
                                <WorkspaceSkeleton className="h-6 w-16" />
                            </div>
                            <WorkspaceSkeleton className="h-8 w-8 rounded-lg" />
                        </div>
                    </WorkspaceCard>
                ))}
            </div>

            {/* Pipeline Overview & Recent Activity Skeleton */}
            <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
                <WorkspaceCard padding="lg" className="space-y-4">
                    <div className="flex items-center justify-between">
                        <WorkspaceSkeleton className="h-5 w-36" />
                        <WorkspaceSkeleton className="h-4 w-20" />
                    </div>
                    <div className="space-y-3">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <div key={i} className="space-y-2">
                                <div className="flex justify-between">
                                    <WorkspaceSkeleton className="h-3.5 w-24" />
                                    <WorkspaceSkeleton className="h-3.5 w-16" />
                                </div>
                                <WorkspaceSkeleton className="h-2 w-full rounded-full" />
                            </div>
                        ))}
                    </div>
                </WorkspaceCard>

                <WorkspaceCard padding="lg" className="space-y-4">
                    <WorkspaceSkeleton className="h-5 w-32" />
                    <div className="space-y-3">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <WorkspaceSkeleton className="h-8 w-8 rounded-full shrink-0" />
                                <div className="flex-1 space-y-1.5">
                                    <WorkspaceSkeleton className="h-3.5 w-40" />
                                    <WorkspaceSkeleton className="h-3 w-24" />
                                </div>
                            </div>
                        ))}
                    </div>
                </WorkspaceCard>
            </div>

            {/* Recent Leads & Upcoming Activities Skeleton */}
            <div className="grid gap-4 lg:grid-cols-2">
                <WorkspaceCard padding="lg" className="space-y-4">
                    <WorkspaceSkeleton className="h-5 w-28" />
                    <div className="space-y-3">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <div key={i} className="flex items-center justify-between rounded-lg border border-[var(--workspace-border)] p-3">
                                <div className="space-y-1.5">
                                    <WorkspaceSkeleton className="h-3.5 w-32" />
                                    <WorkspaceSkeleton className="h-3 w-20" />
                                </div>
                                <WorkspaceSkeleton className="h-5 w-16 rounded-full" />
                            </div>
                        ))}
                    </div>
                </WorkspaceCard>

                <WorkspaceCard padding="lg" className="space-y-4">
                    <WorkspaceSkeleton className="h-5 w-36" />
                    <div className="space-y-3">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <div key={i} className="flex items-center justify-between rounded-lg border border-[var(--workspace-border)] p-3">
                                <div className="space-y-1.5">
                                    <WorkspaceSkeleton className="h-3.5 w-36" />
                                    <WorkspaceSkeleton className="h-3 w-24" />
                                </div>
                                <WorkspaceSkeleton className="h-5 w-14 rounded-full" />
                            </div>
                        ))}
                    </div>
                </WorkspaceCard>
            </div>
        </div>
    );
}
