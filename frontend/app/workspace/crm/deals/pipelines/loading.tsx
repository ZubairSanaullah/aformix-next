import {
    WorkspaceBreadcrumbs,
    WorkspaceCard,
    WorkspacePageHeader,
    WorkspaceSkeleton,
} from "@/components/workspace/ui";

export default function PipelinesLoading() {
    return (
        <div className="space-y-6">
            <WorkspaceBreadcrumbs
                items={[
                    { label: "CRM", href: "/workspace/crm" },
                    { label: "Deals", href: "/workspace/crm/deals" },
                    { label: "Pipelines" },
                ]}
            />

            <WorkspacePageHeader
                title="Pipeline Settings"
                description="Manage your sales pipelines and their stages."
            />

            <div className="grid gap-6 lg:grid-cols-3">
                {/* Pipeline List Sidebar Skeleton */}
                <WorkspaceCard padding="md" className="space-y-3 lg:col-span-1">
                    <div className="flex items-center justify-between pb-2">
                        <WorkspaceSkeleton className="h-4 w-24" />
                        <WorkspaceSkeleton className="h-8 w-8 rounded-lg" />
                    </div>
                    {Array.from({ length: 3 }).map((_, i) => (
                        <div
                            key={i}
                            className="flex items-center justify-between rounded-lg border border-[var(--workspace-border)] p-3"
                        >
                            <WorkspaceSkeleton className="h-4 w-28" />
                            <WorkspaceSkeleton className="h-4 w-8 rounded-full" />
                        </div>
                    ))}
                </WorkspaceCard>

                {/* Pipeline Stages Editor Skeleton */}
                <WorkspaceCard padding="md" className="space-y-4 lg:col-span-2">
                    <div className="flex items-center justify-between border-b border-[var(--workspace-border)] pb-3">
                        <WorkspaceSkeleton className="h-5 w-40" />
                        <WorkspaceSkeleton className="h-8 w-24 rounded-lg" />
                    </div>
                    <div className="space-y-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <div
                                key={i}
                                className="flex items-center justify-between rounded-lg border border-[var(--workspace-border)] p-3"
                            >
                                <div className="flex items-center gap-3">
                                    <WorkspaceSkeleton className="h-4 w-4 rounded" />
                                    <WorkspaceSkeleton className="h-4 w-32" />
                                </div>
                                <div className="flex items-center gap-2">
                                    <WorkspaceSkeleton className="h-6 w-16 rounded-full" />
                                    <WorkspaceSkeleton className="h-7 w-7 rounded-lg" />
                                </div>
                            </div>
                        ))}
                    </div>
                </WorkspaceCard>
            </div>
        </div>
    );
}
