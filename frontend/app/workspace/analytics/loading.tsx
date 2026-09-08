import { WorkspaceCard, WorkspacePageHeader, WorkspaceSkeleton } from "@/components/workspace/ui";

export default function AnalyticsLoading() {
    return (
        <div className="space-y-6 pb-12">
            {/* Header with DateRange & action buttons skeleton */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <WorkspacePageHeader
                    title="Analytics"
                    description="Performance metrics, revenue analytics, and pipeline trends."
                />
                <div className="flex flex-wrap items-center gap-3">
                    <WorkspaceSkeleton className="h-9 w-36 rounded-xl" />
                    <WorkspaceSkeleton className="h-9 w-28 rounded-xl" />
                    <WorkspaceSkeleton className="h-9 w-9 rounded-xl" />
                </div>
            </div>

            {/* Overview KPI Cards (4 metrics) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <WorkspaceCard key={i} padding="md" className="space-y-3">
                        <div className="flex items-center justify-between">
                            <WorkspaceSkeleton className="h-4 w-24" />
                            <WorkspaceSkeleton className="h-7 w-7 rounded-lg" />
                        </div>
                        <WorkspaceSkeleton className="h-7 w-32" />
                        <WorkspaceSkeleton className="h-4 w-20" />
                    </WorkspaceCard>
                ))}
            </div>

            {/* Financial Performance Chart Card */}
            <WorkspaceCard padding="lg" className="space-y-4">
                <div className="flex items-center justify-between">
                    <WorkspaceSkeleton className="h-5 w-44" />
                    <WorkspaceSkeleton className="h-4 w-32" />
                </div>
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                    <WorkspaceSkeleton className="h-[280px] lg:col-span-2 rounded-xl" />
                    <WorkspaceSkeleton className="h-[280px] rounded-xl" />
                </div>
            </WorkspaceCard>

            {/* Trend Chart Card */}
            <WorkspaceCard padding="lg" className="space-y-4">
                <div className="flex items-center justify-between">
                    <WorkspaceSkeleton className="h-5 w-36" />
                    <WorkspaceSkeleton className="h-4 w-28" />
                </div>
                <WorkspaceSkeleton className="h-[300px] w-full rounded-xl" />
            </WorkspaceCard>

            {/* CRM & Projects 2-col Grid */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <WorkspaceCard padding="lg" className="space-y-4">
                    <WorkspaceSkeleton className="h-5 w-32" />
                    <WorkspaceSkeleton className="h-[240px] w-full rounded-xl" />
                </WorkspaceCard>
                <WorkspaceCard padding="lg" className="space-y-4">
                    <WorkspaceSkeleton className="h-5 w-36" />
                    <WorkspaceSkeleton className="h-[240px] w-full rounded-xl" />
                </WorkspaceCard>
            </div>
        </div>
    );
}
