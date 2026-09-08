import {
    WorkspaceBreadcrumbs,
    WorkspaceCard,
    WorkspacePageHeader,
    WorkspaceSkeleton,
} from "@/components/workspace/ui";

export default function FinanceCategoryDetailLoading() {
    return (
        <div className="space-y-6">
            <WorkspaceBreadcrumbs
                items={[
                    { label: "Finance", href: "/workspace/finance" },
                    { label: "Categories", href: "/workspace/finance/categories" },
                    { label: "Edit" },
                ]}
            />

            <WorkspacePageHeader
                title="Edit Category"
                description="Update financial category details."
            />

            <div className="max-w-2xl">
                <WorkspaceCard padding="lg" className="space-y-5">
                    <div className="space-y-2">
                        <WorkspaceSkeleton className="h-4 w-20" />
                        <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                    </div>

                    <div className="space-y-2">
                        <WorkspaceSkeleton className="h-4 w-16" />
                        <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                    </div>

                    <div className="space-y-2">
                        <WorkspaceSkeleton className="h-4 w-24" />
                        <WorkspaceSkeleton className="h-20 w-full rounded-lg" />
                    </div>

                    <div className="flex justify-between items-center pt-2">
                        <WorkspaceSkeleton className="h-9 w-24 rounded-xl" />
                        <WorkspaceSkeleton className="h-9 w-32 rounded-xl" />
                    </div>
                </WorkspaceCard>
            </div>
        </div>
    );
}
