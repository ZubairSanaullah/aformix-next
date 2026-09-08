import {
    WorkspaceBreadcrumbs,
    WorkspaceCard,
    WorkspacePageHeader,
    WorkspaceSkeleton,
} from "@/components/workspace/ui";

export default function EditPostLoading() {
    return (
        <div className="space-y-6">
            <WorkspaceBreadcrumbs
                items={[
                    { label: "Blog", href: "/workspace/blog" },
                    { label: "Edit Post" },
                ]}
            />

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <WorkspacePageHeader
                    title="Edit Post"
                    description="Update content, SEO settings, and publish status."
                />
                <div className="flex items-center gap-3 shrink-0">
                    <WorkspaceSkeleton className="h-9 w-20 rounded-xl" />
                    <WorkspaceSkeleton className="h-9 w-28 rounded-xl" />
                </div>
            </div>

            {/* 2-Column Editor Layout Skeleton */}
            <div className="grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
                {/* Left: Main Post Editor */}
                <div className="min-w-0 space-y-4">
                    <WorkspaceCard padding="lg" className="space-y-4">
                        <div className="space-y-2">
                            <WorkspaceSkeleton className="h-4 w-16" />
                            <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                        </div>

                        <div className="space-y-2">
                            <WorkspaceSkeleton className="h-4 w-12" />
                            <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                        </div>

                        <div className="space-y-2">
                            <WorkspaceSkeleton className="h-4 w-20" />
                            <WorkspaceSkeleton className="h-20 w-full rounded-lg" />
                        </div>

                        <div className="space-y-2">
                            <WorkspaceSkeleton className="h-4 w-16" />
                            <WorkspaceSkeleton className="h-72 w-full rounded-lg" />
                        </div>
                    </WorkspaceCard>
                </div>

                {/* Right: Sidebar Panels */}
                <aside className="min-w-0 space-y-4">
                    <WorkspaceCard padding="md" className="space-y-3">
                        <WorkspaceSkeleton className="h-4 w-24" />
                        <WorkspaceSkeleton className="h-9 w-full rounded-lg" />
                        <WorkspaceSkeleton className="h-9 w-full rounded-lg" />
                    </WorkspaceCard>

                    <WorkspaceCard padding="md" className="space-y-3">
                        <WorkspaceSkeleton className="h-4 w-28" />
                        <WorkspaceSkeleton className="h-9 w-full rounded-lg" />
                        <WorkspaceSkeleton className="h-20 w-full rounded-lg" />
                    </WorkspaceCard>

                    <WorkspaceCard padding="md" className="space-y-3">
                        <WorkspaceSkeleton className="h-4 w-32" />
                        <WorkspaceSkeleton className="h-32 w-full rounded-lg" />
                    </WorkspaceCard>
                </aside>
            </div>
        </div>
    );
}
