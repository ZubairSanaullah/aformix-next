import {
    WorkspaceBreadcrumbs,
    WorkspaceCard,
    WorkspacePageHeader,
    WorkspaceSkeleton,
} from "@/components/workspace/ui";

export default function CreateCategoryLoading() {
    return (
        <div className="space-y-6">
            <WorkspaceBreadcrumbs
                items={[
                    { label: "Categories", href: "/workspace/categories" },
                    { label: "Create" },
                ]}
            />

            <WorkspacePageHeader
                title="Create New Category"
                description="Create a new category for your blog."
            />

            <div className="max-w-2xl">
                <WorkspaceCard padding="lg" className="space-y-5">
                    <div className="space-y-1.5 border-b border-[var(--workspace-border)] pb-4">
                        <WorkspaceSkeleton className="h-5 w-36" />
                        <WorkspaceSkeleton className="h-3.5 w-60" />
                    </div>

                    <div className="space-y-2">
                        <WorkspaceSkeleton className="h-4 w-16" />
                        <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                    </div>

                    <div className="space-y-2">
                        <WorkspaceSkeleton className="h-4 w-24" />
                        <WorkspaceSkeleton className="h-24 w-full rounded-lg" />
                    </div>

                    <div className="flex justify-end pt-2">
                        <WorkspaceSkeleton className="h-9 w-32 rounded-xl" />
                    </div>
                </WorkspaceCard>
            </div>
        </div>
    );
}
