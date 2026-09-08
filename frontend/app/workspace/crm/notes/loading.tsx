import {
    WorkspaceBreadcrumbs,
    WorkspaceCard,
    WorkspacePageHeader,
    WorkspaceSkeleton,
} from "@/components/workspace/ui";

export default function NotesLoading() {
    return (
        <div className="space-y-6">
            <WorkspaceBreadcrumbs
                items={[
                    { label: "CRM", href: "/workspace/crm" },
                    { label: "Notes" },
                ]}
            />

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <WorkspacePageHeader
                    title="Notes"
                    description="Keep track of thoughts, meeting summaries, and important details."
                />
                <WorkspaceSkeleton className="h-9 w-28 rounded-xl shrink-0" />
            </div>

            {/* Filter Bar Skeleton */}
            <WorkspaceCard padding="sm">
                <div className="flex flex-wrap items-center gap-3">
                    <WorkspaceSkeleton className="h-9 w-64 rounded-lg" />
                    <WorkspaceSkeleton className="h-9 w-40 rounded-lg" />
                </div>
            </WorkspaceCard>

            {/* Notes List Skeleton */}
            <div className="grid gap-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <WorkspaceCard key={i} padding="md">
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2.5">
                                    <WorkspaceSkeleton className="h-7 w-7 rounded-full" />
                                    <WorkspaceSkeleton className="h-3.5 w-28" />
                                    <WorkspaceSkeleton className="h-3 w-16" />
                                </div>
                                <WorkspaceSkeleton className="h-5 w-20 rounded-full" />
                            </div>
                            <WorkspaceSkeleton className="h-4 w-full max-w-xl" />
                            <WorkspaceSkeleton className="h-3.5 w-3/4" />
                        </div>
                    </WorkspaceCard>
                ))}
            </div>
        </div>
    );
}
