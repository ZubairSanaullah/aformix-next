import {
    WorkspaceBreadcrumbs,
    WorkspaceCard,
    WorkspacePageHeader,
    WorkspaceSkeleton,
} from "@/components/workspace/ui";

export default function DealsLoading() {
    return (
        <div className="space-y-6">
            <WorkspaceBreadcrumbs
                items={[
                    { label: "CRM", href: "/workspace/crm" },
                    { label: "Deals" },
                ]}
            />

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <WorkspacePageHeader
                    title="Deals"
                    description="Track deals as they move through your sales pipeline."
                />
                <div className="flex items-center gap-2 shrink-0">
                    <WorkspaceSkeleton className="h-9 w-24 rounded-lg" />
                    <WorkspaceSkeleton className="h-9 w-28 rounded-xl" />
                </div>
            </div>

            {/* Filter Bar Skeleton */}
            <WorkspaceCard padding="sm">
                <div className="flex flex-wrap items-center gap-3">
                    <WorkspaceSkeleton className="h-9 w-56 rounded-lg" />
                    <WorkspaceSkeleton className="h-9 w-36 rounded-lg" />
                    <WorkspaceSkeleton className="h-9 w-36 rounded-lg" />
                    <WorkspaceSkeleton className="h-9 w-36 rounded-lg" />
                </div>
            </WorkspaceCard>

            {/* Deals Table Skeleton */}
            <WorkspaceCard padding="none">
                <div className="divide-y divide-[var(--workspace-border)]">
                    {/* Header Row */}
                    <div className="flex items-center justify-between px-4 py-3 bg-[var(--workspace-background)]/50">
                        <div className="flex items-center gap-8">
                            <WorkspaceSkeleton className="h-3 w-32" />
                            <WorkspaceSkeleton className="hidden md:block h-3 w-28" />
                            <WorkspaceSkeleton className="hidden sm:block h-3 w-24" />
                            <WorkspaceSkeleton className="hidden lg:block h-3 w-20" />
                        </div>
                        <WorkspaceSkeleton className="h-3 w-16" />
                    </div>

                    {/* Data Rows */}
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="flex items-center justify-between p-4">
                            <div className="space-y-1.5">
                                <WorkspaceSkeleton className="h-4 w-44" />
                                <WorkspaceSkeleton className="h-3 w-28" />
                            </div>
                            <div className="hidden md:block">
                                <WorkspaceSkeleton className="h-3.5 w-28" />
                            </div>
                            <div className="hidden sm:block">
                                <WorkspaceSkeleton className="h-4 w-20" />
                            </div>
                            <div className="hidden lg:flex items-center gap-2">
                                <WorkspaceSkeleton className="h-5 w-20 rounded-full" />
                            </div>
                            <div className="flex items-center gap-2">
                                <WorkspaceSkeleton className="h-8 w-8 rounded-lg" />
                            </div>
                        </div>
                    ))}
                </div>
            </WorkspaceCard>
        </div>
    );
}
