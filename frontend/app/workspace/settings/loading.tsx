import {
    WorkspaceCard,
    WorkspacePageHeader,
    WorkspaceSkeleton,
} from "@/components/workspace/ui";

export default function SettingsLoading() {
    return (
        <div className="mx-auto w-full max-w-6xl space-y-6">
            <WorkspacePageHeader
                title="Settings"
                description="Manage your Aformix workspace and account preferences."
            />

            <div className="space-y-4 lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-6 lg:space-y-0">
                {/* Navigation items skeleton */}
                <WorkspaceCard padding="sm" className="h-fit space-y-1">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="flex items-center gap-3 rounded-lg px-3 py-2.5">
                            <WorkspaceSkeleton className="h-4 w-4 rounded shrink-0" />
                            <WorkspaceSkeleton className="h-4 w-24" />
                        </div>
                    ))}
                </WorkspaceCard>

                {/* Settings panel content skeleton */}
                <WorkspaceCard padding="lg" className="space-y-6">
                    <div className="space-y-2 border-b border-[var(--workspace-border)] pb-4">
                        <WorkspaceSkeleton className="h-5 w-40" />
                        <WorkspaceSkeleton className="h-3.5 w-64" />
                    </div>

                    <div className="space-y-5">
                        <div className="flex items-center gap-4">
                            <WorkspaceSkeleton className="h-16 w-16 rounded-full shrink-0" />
                            <div className="space-y-2">
                                <WorkspaceSkeleton className="h-8 w-28 rounded-lg" />
                                <WorkspaceSkeleton className="h-3 w-40" />
                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <WorkspaceSkeleton className="h-3.5 w-20" />
                                <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                            </div>
                            <div className="space-y-2">
                                <WorkspaceSkeleton className="h-3.5 w-20" />
                                <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <WorkspaceSkeleton className="h-3.5 w-16" />
                            <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                        </div>

                        <div className="pt-2">
                            <WorkspaceSkeleton className="h-9 w-28 rounded-lg" />
                        </div>
                    </div>
                </WorkspaceCard>
            </div>
        </div>
    );
}
