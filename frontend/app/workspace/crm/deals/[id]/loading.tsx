import {
    WorkspaceBreadcrumbs,
    WorkspaceCard,
    WorkspaceSkeleton,
} from "@/components/workspace/ui";

export default function DealDetailLoading() {
    return (
        <div className="space-y-6">
            <WorkspaceBreadcrumbs
                items={[
                    { label: "CRM", href: "/workspace/crm" },
                    { label: "Deals", href: "/workspace/crm/deals" },
                    { label: "Loading..." },
                ]}
            />

            {/* Deal Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-2">
                    <div className="flex items-center gap-3">
                        <WorkspaceSkeleton className="h-7 w-60 rounded-lg" />
                        <WorkspaceSkeleton className="h-6 w-24 rounded-full" />
                    </div>
                    <WorkspaceSkeleton className="h-4 w-40" />
                </div>
                <div className="flex items-center gap-2 shrink-0">
                    <WorkspaceSkeleton className="h-9 w-20 rounded-xl" />
                    <WorkspaceSkeleton className="h-9 w-20 rounded-xl" />
                </div>
            </div>

            {/* Pipeline Stage Progress Bar Skeleton */}
            <WorkspaceCard padding="md">
                <div className="flex items-center justify-between gap-2 overflow-x-auto py-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="flex flex-1 items-center gap-2">
                            <WorkspaceSkeleton className="h-8 w-full rounded-lg" />
                        </div>
                    ))}
                </div>
            </WorkspaceCard>

            {/* 2-Column Detail Layout */}
            <div className="grid gap-6 lg:grid-cols-3">
                {/* Left: Deal Overview & Activity */}
                <div className="space-y-6 lg:col-span-2">
                    <WorkspaceCard padding="lg" className="space-y-4">
                        <WorkspaceSkeleton className="h-5 w-36" />
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-1">
                                <WorkspaceSkeleton className="h-3.5 w-20" />
                                <WorkspaceSkeleton className="h-6 w-32" />
                            </div>
                            <div className="space-y-1">
                                <WorkspaceSkeleton className="h-3.5 w-24" />
                                <WorkspaceSkeleton className="h-5 w-28" />
                            </div>
                        </div>
                    </WorkspaceCard>

                    <WorkspaceCard padding="lg" className="space-y-3">
                        <WorkspaceSkeleton className="h-5 w-32" />
                        <div className="space-y-3">
                            {Array.from({ length: 3 }).map((_, i) => (
                                <div
                                    key={i}
                                    className="flex items-start gap-3 rounded-lg border border-[var(--workspace-border)] p-3"
                                >
                                    <WorkspaceSkeleton className="h-8 w-8 rounded-full shrink-0" />
                                    <div className="flex-1 space-y-1.5">
                                        <WorkspaceSkeleton className="h-4 w-48" />
                                        <WorkspaceSkeleton className="h-3 w-32" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </WorkspaceCard>
                </div>

                {/* Right: Deal Metadata Sidebar */}
                <div className="space-y-6">
                    <WorkspaceCard padding="md" className="space-y-4">
                        <WorkspaceSkeleton className="h-5 w-28" />
                        <div className="divide-y divide-[var(--workspace-border)]">
                            {Array.from({ length: 4 }).map((_, i) => (
                                <div key={i} className="flex items-center justify-between py-2.5">
                                    <WorkspaceSkeleton className="h-3.5 w-20" />
                                    <WorkspaceSkeleton className="h-3.5 w-28" />
                                </div>
                            ))}
                        </div>
                    </WorkspaceCard>
                </div>
            </div>
        </div>
    );
}
