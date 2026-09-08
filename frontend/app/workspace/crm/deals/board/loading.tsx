import {
    WorkspaceBreadcrumbs,
    WorkspaceCard,
    WorkspacePageHeader,
    WorkspaceSkeleton,
} from "@/components/workspace/ui";

export default function DealBoardLoading() {
    return (
        <div className="space-y-6">
            <WorkspaceBreadcrumbs
                items={[
                    { label: "CRM", href: "/workspace/crm" },
                    { label: "Deals", href: "/workspace/crm/deals" },
                    { label: "Board" },
                ]}
            />

            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <WorkspacePageHeader
                    title="Deal Board"
                    description="Drag deals between stages to update their pipeline position."
                />
                <WorkspaceSkeleton className="h-9 w-24 rounded-lg shrink-0" />
            </div>

            {/* Pipeline Selector Skeleton */}
            <div className="flex items-center gap-3">
                <WorkspaceSkeleton className="h-9 w-52 rounded-lg" />
            </div>

            {/* Kanban Columns Skeleton */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, colIndex) => (
                    <div
                        key={colIndex}
                        className="flex flex-col rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-background)]/60 p-3"
                    >
                        {/* Column Header */}
                        <div className="mb-3 flex items-center justify-between">
                            <WorkspaceSkeleton className="h-4 w-24" />
                            <WorkspaceSkeleton className="h-5 w-6 rounded-full" />
                        </div>

                        {/* Cards in Column */}
                        <div className="space-y-3">
                            {Array.from({ length: 3 - (colIndex % 2) }).map((_, cardIndex) => (
                                <WorkspaceCard key={cardIndex} padding="sm">
                                    <div className="space-y-2">
                                        <WorkspaceSkeleton className="h-4 w-3/4" />
                                        <div className="flex items-center justify-between pt-1">
                                            <WorkspaceSkeleton className="h-3.5 w-16" />
                                            <WorkspaceSkeleton className="h-3.5 w-20" />
                                        </div>
                                    </div>
                                </WorkspaceCard>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
