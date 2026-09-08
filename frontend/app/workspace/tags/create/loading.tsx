import {
    WorkspaceBreadcrumbs,
    WorkspaceCard,
    WorkspacePageHeader,
    WorkspaceSkeleton,
} from "@/components/workspace/ui";

export default function CreateTagLoading() {
    return (
        <div className="space-y-6">
            <WorkspaceBreadcrumbs
                items={[
                    { label: "Tags", href: "/workspace/tags" },
                    { label: "Create" },
                ]}
            />

            <WorkspacePageHeader
                title="Create New Tag"
                description="Create a new tag for categorizing posts."
            />

            <div className="max-w-2xl">
                <WorkspaceCard padding="lg" className="space-y-5">
                    <div className="space-y-1.5 border-b border-[var(--workspace-border)] pb-4">
                        <WorkspaceSkeleton className="h-5 w-28" />
                        <WorkspaceSkeleton className="h-3.5 w-48" />
                    </div>

                    <div className="space-y-2">
                        <WorkspaceSkeleton className="h-4 w-16" />
                        <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                    </div>

                    <div className="space-y-2">
                        <WorkspaceSkeleton className="h-4 w-24" />
                        <WorkspaceSkeleton className="h-20 w-full rounded-lg" />
                    </div>

                    <div className="flex justify-end pt-2">
                        <WorkspaceSkeleton className="h-9 w-28 rounded-xl" />
                    </div>
                </WorkspaceCard>
            </div>
        </div>
    );
}
