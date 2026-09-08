import {
    WorkspaceBreadcrumbs,
    WorkspaceCard,
    WorkspacePageHeader,
    WorkspaceSkeleton,
} from "@/components/workspace/ui";

export default function SearchLoading() {
    return (
        <div className="space-y-6">
            <WorkspaceBreadcrumbs />

            <WorkspacePageHeader
                title="Search Results"
                description="Searching across contacts, companies, leads, deals, activities, and notes..."
            />

            {/* Results groups skeleton */}
            <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                    <WorkspaceCard key={i} padding="none">
                        <div className="border-b border-[var(--workspace-border)] px-5 py-4">
                            <WorkspaceSkeleton className="h-5 w-32" />
                        </div>
                        <div className="divide-y divide-[var(--workspace-border)]">
                            {Array.from({ length: 3 }).map((_, j) => (
                                <div key={j} className="flex items-center gap-3 px-5 py-3.5">
                                    <WorkspaceSkeleton className="h-8 w-8 rounded-lg shrink-0" />
                                    <div className="flex-1 space-y-1.5">
                                        <WorkspaceSkeleton className="h-4 w-48" />
                                        <WorkspaceSkeleton className="h-3 w-32" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </WorkspaceCard>
                ))}
            </div>
        </div>
    );
}
