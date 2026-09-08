import {
    WorkspaceBreadcrumbs,
    WorkspaceCard,
    WorkspacePageHeader,
    WorkspaceSkeleton,
} from "@/components/workspace/ui";

export default function BlogTrashLoading() {
    return (
        <div className="space-y-6">
            <WorkspaceBreadcrumbs
                items={[
                    { label: "Blog", href: "/workspace/blog" },
                    { label: "Trash" },
                ]}
            />

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <WorkspacePageHeader
                    title="Trash"
                    description="Restore or permanently delete posts."
                />
                <div className="flex items-center gap-3 shrink-0">
                    <WorkspaceSkeleton className="h-9 w-28 rounded-xl" />
                </div>
            </div>

            {/* Posts Table Skeleton */}
            <WorkspaceCard padding="none">
                <div className="divide-y divide-[var(--workspace-border)]">
                    {/* Header Row */}
                    <div className="flex items-center justify-between px-4 py-3 bg-[var(--workspace-background)]/50">
                        <div className="flex items-center gap-8">
                            <WorkspaceSkeleton className="h-3 w-32" />
                            <WorkspaceSkeleton className="hidden md:block h-3 w-20" />
                            <WorkspaceSkeleton className="hidden sm:block h-3 w-20" />
                        </div>
                        <WorkspaceSkeleton className="h-3 w-16" />
                    </div>

                    {/* Data Rows */}
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="flex items-center justify-between p-4">
                            <div className="space-y-1.5">
                                <WorkspaceSkeleton className="h-4 w-48" />
                                <WorkspaceSkeleton className="h-3 w-28" />
                            </div>
                            <div className="hidden md:block">
                                <WorkspaceSkeleton className="h-5 w-16 rounded-full" />
                            </div>
                            <div className="hidden sm:block">
                                <WorkspaceSkeleton className="h-3.5 w-24" />
                            </div>
                            <div className="flex items-center gap-2">
                                <WorkspaceSkeleton className="h-8 w-16 rounded-lg" />
                                <WorkspaceSkeleton className="h-8 w-16 rounded-lg" />
                            </div>
                        </div>
                    ))}
                </div>
            </WorkspaceCard>
        </div>
    );
}
