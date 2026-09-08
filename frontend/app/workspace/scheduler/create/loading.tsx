import {
    WorkspaceBreadcrumbs,
    WorkspaceCard,
    WorkspacePageHeader,
    WorkspaceSkeleton,
} from "@/components/workspace/ui";

export default function CreateEventLoading() {
    return (
        <div className="space-y-6">
            <WorkspaceBreadcrumbs
                items={[
                    { label: "Scheduler", href: "/workspace/scheduler" },
                    { label: "Create Event" },
                ]}
            />

            <WorkspacePageHeader
                title="Create Event"
                description="Schedule a new calendar event, meeting, or reminder."
            />

            <div className="max-w-3xl space-y-6">
                <WorkspaceCard padding="lg" className="space-y-5">
                    {/* Event Title */}
                    <div className="space-y-2">
                        <WorkspaceSkeleton className="h-4 w-20" />
                        <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                    </div>

                    {/* Date / Time Row */}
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

                    {/* All-Day Checkbox Row */}
                    <div className="flex items-center gap-3">
                        <WorkspaceSkeleton className="h-4 w-4 rounded" />
                        <WorkspaceSkeleton className="h-4 w-24" />
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <WorkspaceSkeleton className="h-4 w-24" />
                        <WorkspaceSkeleton className="h-24 w-full rounded-lg" />
                    </div>

                    {/* Location / Meeting URL */}
                    <div className="space-y-2">
                        <WorkspaceSkeleton className="h-4 w-28" />
                        <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                    </div>

                    {/* CRM Relationships */}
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

                {/* Actions */}
                <div className="flex items-center justify-end gap-3">
                    <WorkspaceSkeleton className="h-9 w-20 rounded-xl" />
                    <WorkspaceSkeleton className="h-9 w-28 rounded-xl" />
                </div>
            </div>
        </div>
    );
}
