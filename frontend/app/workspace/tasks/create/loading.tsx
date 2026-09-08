import {
    WorkspaceBreadcrumbs,
    WorkspaceCard,
    WorkspacePageHeader,
    WorkspaceSkeleton,
} from "@/components/workspace/ui";

export default function CreateTaskLoading() {
    return (
        <div className="space-y-6">
            <WorkspaceBreadcrumbs
                items={[
                    { label: "Tasks", href: "/workspace/tasks" },
                    { label: "Create Task" },
                ]}
            />

            <WorkspacePageHeader
                title="Create Task"
                description="Create a task and optionally connect it to your CRM records."
            />

            <div className="max-w-4xl space-y-6">
                <WorkspaceCard padding="lg" className="space-y-5">
                    {/* Task Title */}
                    <div className="space-y-2">
                        <WorkspaceSkeleton className="h-4 w-20" />
                        <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <WorkspaceSkeleton className="h-4 w-24" />
                        <WorkspaceSkeleton className="h-28 w-full rounded-lg" />
                    </div>

                    {/* Status & Priority Row */}
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <WorkspaceSkeleton className="h-4 w-16" />
                            <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                        </div>
                        <div className="space-y-2">
                            <WorkspaceSkeleton className="h-4 w-16" />
                            <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                        </div>
                    </div>

                    {/* Due Date Row */}
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <WorkspaceSkeleton className="h-4 w-20" />
                            <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                        </div>
                        <div className="space-y-2">
                            <WorkspaceSkeleton className="h-4 w-20" />
                            <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                        </div>
                    </div>
                </WorkspaceCard>

                {/* CRM Links Card Skeleton */}
                <WorkspaceCard padding="lg" className="space-y-4">
                    <WorkspaceSkeleton className="h-5 w-44" />
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <WorkspaceSkeleton className="h-4 w-20" />
                            <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                        </div>
                        <div className="space-y-2">
                            <WorkspaceSkeleton className="h-4 w-20" />
                            <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                        </div>
                        <div className="space-y-2">
                            <WorkspaceSkeleton className="h-4 w-16" />
                            <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                        </div>
                        <div className="space-y-2">
                            <WorkspaceSkeleton className="h-4 w-16" />
                            <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                        </div>
                    </div>
                </WorkspaceCard>

                {/* Actions Row */}
                <div className="flex items-center justify-end gap-3">
                    <WorkspaceSkeleton className="h-9 w-20 rounded-xl" />
                    <WorkspaceSkeleton className="h-9 w-28 rounded-xl" />
                </div>
            </div>
        </div>
    );
}
