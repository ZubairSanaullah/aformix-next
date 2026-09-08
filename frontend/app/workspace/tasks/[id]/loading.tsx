import {
    WorkspaceBreadcrumbs,
    WorkspaceCard,
    WorkspaceSkeleton,
} from "@/components/workspace/ui";

export default function TaskDetailLoading() {
    return (
        <div className="space-y-6">
            <WorkspaceBreadcrumbs
                items={[
                    { label: "Tasks", href: "/workspace/tasks" },
                    { label: "Loading..." },
                ]}
            />

            {/* Task Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-2">
                    <div className="flex items-center gap-3">
                        <WorkspaceSkeleton className="h-7 w-64 rounded-lg" />
                        <WorkspaceSkeleton className="h-6 w-20 rounded-full" />
                        <WorkspaceSkeleton className="h-6 w-16 rounded-full" />
                    </div>
                    <WorkspaceSkeleton className="h-4 w-44" />
                </div>
                <div className="flex items-center gap-2 shrink-0">
                    <WorkspaceSkeleton className="h-9 w-20 rounded-xl" />
                    <WorkspaceSkeleton className="h-9 w-20 rounded-xl" />
                </div>
            </div>

            {/* 2-Column Detail Layout */}
            <div className="grid gap-6 lg:grid-cols-3">
                {/* Left: Description & Details */}
                <div className="space-y-6 lg:col-span-2">
                    <WorkspaceCard padding="lg" className="space-y-4">
                        <WorkspaceSkeleton className="h-5 w-32" />
                        <div className="space-y-2">
                            <WorkspaceSkeleton className="h-4 w-full" />
                            <WorkspaceSkeleton className="h-4 w-5/6" />
                            <WorkspaceSkeleton className="h-4 w-4/6" />
                        </div>
                    </WorkspaceCard>

                    <WorkspaceCard padding="lg" className="space-y-3">
                        <WorkspaceSkeleton className="h-5 w-36" />
                        <div className="space-y-2">
                            {Array.from({ length: 3 }).map((_, i) => (
                                <div
                                    key={i}
                                    className="flex items-center justify-between rounded-lg border border-[var(--workspace-border)] p-3"
                                >
                                    <WorkspaceSkeleton className="h-4 w-48" />
                                    <WorkspaceSkeleton className="h-5 w-16 rounded-full" />
                                </div>
                            ))}
                        </div>
                    </WorkspaceCard>
                </div>

                {/* Right: Metadata Sidebar */}
                <div className="space-y-6">
                    <WorkspaceCard padding="md" className="space-y-4">
                        <WorkspaceSkeleton className="h-5 w-28" />
                        <div className="divide-y divide-[var(--workspace-border)]">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <div key={i} className="flex items-center justify-between py-2.5">
                                    <WorkspaceSkeleton className="h-3.5 w-20" />
                                    <WorkspaceSkeleton className="h-3.5 w-28" />
                                </div>
                            ))}
                        </div>
                    </WorkspaceCard>

                    <WorkspaceCard padding="md" className="space-y-3">
                        <WorkspaceSkeleton className="h-5 w-32" />
                        <div className="space-y-2">
                            <WorkspaceSkeleton className="h-8 w-full rounded-lg" />
                            <WorkspaceSkeleton className="h-8 w-full rounded-lg" />
                        </div>
                    </WorkspaceCard>
                </div>
            </div>
        </div>
    );
}
