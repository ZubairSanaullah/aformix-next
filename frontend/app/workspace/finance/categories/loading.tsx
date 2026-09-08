import {
    WorkspaceBreadcrumbs,
    WorkspaceCard,
    WorkspacePageHeader,
    WorkspaceSkeleton,
} from "@/components/workspace/ui";

export default function FinanceCategoriesLoading() {
    return (
        <div className="space-y-6">
            <WorkspaceBreadcrumbs
                items={[
                    { label: "Finance", href: "/workspace/finance" },
                    { label: "Categories" },
                ]}
            />

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <WorkspacePageHeader
                    title="Categories"
                    description="Manage financial transaction categories."
                />
                <WorkspaceSkeleton className="h-9 w-36 rounded-xl shrink-0" />
            </div>

            {/* Filter Bar Skeleton */}
            <div className="flex flex-wrap items-center gap-3">
                <WorkspaceSkeleton className="h-9 w-60 rounded-lg" />
                <WorkspaceSkeleton className="h-9 w-48 rounded-lg" />
            </div>

            {/* Categories Table Skeleton */}
            <WorkspaceCard padding="none">
                <div className="divide-y divide-[var(--workspace-border)]">
                    {/* Table Header */}
                    <div className="flex items-center justify-between px-4 py-3 bg-[var(--workspace-background)]/50">
                        <div className="flex items-center gap-8">
                            <WorkspaceSkeleton className="h-3 w-28" />
                            <WorkspaceSkeleton className="hidden sm:block h-3 w-20" />
                            <WorkspaceSkeleton className="hidden md:block h-3 w-20" />
                        </div>
                        <WorkspaceSkeleton className="h-3 w-16" />
                    </div>

                    {/* Data Rows */}
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="flex items-center justify-between p-4">
                            <div className="flex items-center gap-3">
                                <WorkspaceSkeleton className="h-3.5 w-3.5 rounded-full shrink-0" />
                                <div className="space-y-1">
                                    <WorkspaceSkeleton className="h-4 w-32" />
                                    <WorkspaceSkeleton className="h-3 w-20" />
                                </div>
                            </div>
                            <div className="hidden sm:block">
                                <WorkspaceSkeleton className="h-5 w-18 rounded-full" />
                            </div>
                            <div className="hidden md:block">
                                <WorkspaceSkeleton className="h-3.5 w-12" />
                            </div>
                            <div className="flex items-center gap-2">
                                <WorkspaceSkeleton className="h-8 w-8 rounded-lg" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination Footer */}
                <div className="flex items-center justify-between border-t border-[var(--workspace-border)] px-4 py-3">
                    <WorkspaceSkeleton className="h-3.5 w-32" />
                    <div className="flex items-center gap-2">
                        <WorkspaceSkeleton className="h-8 w-20 rounded-lg" />
                        <WorkspaceSkeleton className="h-8 w-16 rounded-lg" />
                    </div>
                </div>
            </WorkspaceCard>
        </div>
    );
}
