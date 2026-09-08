import {
    WorkspaceBreadcrumbs,
    WorkspaceCard,
    WorkspacePageHeader,
    WorkspaceSkeleton,
} from "@/components/workspace/ui";

export default function FinanceImportsLoading() {
    return (
        <div className="space-y-6">
            <WorkspaceBreadcrumbs
                items={[
                    { label: "Finance", href: "/workspace/finance" },
                    { label: "Imports" },
                ]}
            />

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <WorkspacePageHeader
                    title="Imports"
                    description="View import history and upload new files."
                />
                <WorkspaceSkeleton className="h-9 w-32 rounded-xl shrink-0" />
            </div>

            {/* Imports Table Skeleton */}
            <WorkspaceCard padding="none">
                <div className="divide-y divide-[var(--workspace-border)]">
                    {/* Table Header */}
                    <div className="flex items-center justify-between px-4 py-3 bg-[var(--workspace-background)]/50">
                        <div className="flex items-center gap-8">
                            <WorkspaceSkeleton className="h-3 w-32" />
                            <WorkspaceSkeleton className="hidden md:block h-3 w-20" />
                            <WorkspaceSkeleton className="hidden sm:block h-3 w-24" />
                            <WorkspaceSkeleton className="hidden lg:block h-3 w-28" />
                        </div>
                        <WorkspaceSkeleton className="h-3 w-16" />
                    </div>

                    {/* Data Rows */}
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="flex items-center justify-between p-4">
                            <div className="flex items-center gap-3">
                                <WorkspaceSkeleton className="h-9 w-9 rounded-xl shrink-0" />
                                <div className="space-y-1.5">
                                    <WorkspaceSkeleton className="h-4 w-44" />
                                    <WorkspaceSkeleton className="h-3 w-24" />
                                </div>
                            </div>
                            <div className="hidden md:block">
                                <WorkspaceSkeleton className="h-3.5 w-16" />
                            </div>
                            <div className="hidden sm:block">
                                <WorkspaceSkeleton className="h-5 w-20 rounded-full" />
                            </div>
                            <div className="hidden lg:block">
                                <WorkspaceSkeleton className="h-3.5 w-32" />
                            </div>
                            <div className="flex items-center gap-2">
                                <WorkspaceSkeleton className="h-8 w-8 rounded-lg" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination Footer */}
                <div className="flex items-center justify-between border-t border-[var(--workspace-border)] px-4 py-3">
                    <WorkspaceSkeleton className="h-3.5 w-36" />
                    <div className="flex items-center gap-2">
                        <WorkspaceSkeleton className="h-8 w-20 rounded-lg" />
                        <WorkspaceSkeleton className="h-8 w-16 rounded-lg" />
                    </div>
                </div>
            </WorkspaceCard>
        </div>
    );
}
