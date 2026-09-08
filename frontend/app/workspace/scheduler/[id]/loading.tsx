import {
    WorkspaceBreadcrumbs,
    WorkspaceCard,
    WorkspaceSkeleton,
} from "@/components/workspace/ui";

export default function EventDetailLoading() {
    return (
        <div className="space-y-6">
            <WorkspaceBreadcrumbs
                items={[
                    { label: "Scheduler", href: "/workspace/scheduler" },
                    { label: "Loading..." },
                ]}
            />

            {/* Event Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-2">
                    <WorkspaceSkeleton className="h-7 w-64 rounded-lg" />
                    <WorkspaceSkeleton className="h-4 w-44" />
                </div>
                <div className="flex items-center gap-2 shrink-0">
                    <WorkspaceSkeleton className="h-9 w-20 rounded-xl" />
                    <WorkspaceSkeleton className="h-9 w-20 rounded-xl" />
                </div>
            </div>

            <div className="max-w-3xl space-y-6">
                {/* Event Primary Card */}
                <WorkspaceCard padding="lg" className="space-y-5">
                    {/* Date/Time Banner */}
                    <div className="flex items-center gap-3 rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-background)]/50 p-4">
                        <WorkspaceSkeleton className="h-9 w-9 rounded-lg shrink-0" />
                        <div className="space-y-1.5">
                            <WorkspaceSkeleton className="h-4 w-48" />
                            <WorkspaceSkeleton className="h-3 w-32" />
                        </div>
                    </div>

                    {/* Location */}
                    <div className="space-y-1.5">
                        <WorkspaceSkeleton className="h-3.5 w-16" />
                        <WorkspaceSkeleton className="h-4 w-48" />
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <WorkspaceSkeleton className="h-3.5 w-24" />
                        <div className="space-y-1.5">
                            <WorkspaceSkeleton className="h-4 w-full" />
                            <WorkspaceSkeleton className="h-4 w-5/6" />
                        </div>
                    </div>
                </WorkspaceCard>

                {/* Related CRM Entities Card */}
                <WorkspaceCard padding="md" className="space-y-3">
                    <WorkspaceSkeleton className="h-4 w-36" />
                    <div className="grid gap-3 sm:grid-cols-2">
                        <div className="flex items-center gap-3 rounded-lg border border-[var(--workspace-border)] p-3">
                            <WorkspaceSkeleton className="h-8 w-8 rounded-full shrink-0" />
                            <div className="space-y-1">
                                <WorkspaceSkeleton className="h-3.5 w-28" />
                                <WorkspaceSkeleton className="h-3 w-20" />
                            </div>
                        </div>
                        <div className="flex items-center gap-3 rounded-lg border border-[var(--workspace-border)] p-3">
                            <WorkspaceSkeleton className="h-8 w-8 rounded-lg shrink-0" />
                            <div className="space-y-1">
                                <WorkspaceSkeleton className="h-3.5 w-28" />
                                <WorkspaceSkeleton className="h-3 w-20" />
                            </div>
                        </div>
                    </div>
                </WorkspaceCard>
            </div>
        </div>
    );
}
