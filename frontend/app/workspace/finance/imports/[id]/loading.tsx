import {
    WorkspaceBreadcrumbs,
    WorkspaceCard,
    WorkspacePageHeader,
    WorkspaceSkeleton,
} from "@/components/workspace/ui";

export default function ImportDetailLoading() {
    return (
        <div className="space-y-6">
            <WorkspaceBreadcrumbs
                items={[
                    { label: "Finance", href: "/workspace/finance" },
                    { label: "Imports", href: "/workspace/finance/imports" },
                    { label: "Loading..." },
                ]}
            />

            <WorkspacePageHeader
                title="Import Details"
                description="View import summary and results."
            />

            {/* 4 Summary Metric Cards */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <WorkspaceCard key={i} padding="md">
                        <div className="space-y-2">
                            <WorkspaceSkeleton className="h-3.5 w-20" />
                            <WorkspaceSkeleton className="h-6 w-16" />
                        </div>
                    </WorkspaceCard>
                ))}
            </div>

            {/* File Info Card */}
            <WorkspaceCard padding="lg" className="space-y-4">
                <WorkspaceSkeleton className="h-5 w-32" />
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="space-y-1">
                            <WorkspaceSkeleton className="h-3.5 w-24" />
                            <WorkspaceSkeleton className="h-4 w-36" />
                        </div>
                    ))}
                </div>
            </WorkspaceCard>

            {/* Errors / Rows Table Skeleton */}
            <WorkspaceCard padding="none">
                <div className="p-4 border-b border-[var(--workspace-border)]">
                    <WorkspaceSkeleton className="h-5 w-36" />
                </div>
                <div className="divide-y divide-[var(--workspace-border)]">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="flex items-center justify-between p-4">
                            <div className="space-y-1">
                                <WorkspaceSkeleton className="h-4 w-48" />
                                <WorkspaceSkeleton className="h-3.5 w-72" />
                            </div>
                            <WorkspaceSkeleton className="h-6 w-20 rounded-full" />
                        </div>
                    ))}
                </div>
            </WorkspaceCard>
        </div>
    );
}
