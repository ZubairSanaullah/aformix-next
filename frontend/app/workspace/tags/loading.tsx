import { WorkspaceCard, WorkspaceSkeleton } from "@/components/workspace/ui";

export default function TagsLoading() {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div className="space-y-2">
                    <WorkspaceSkeleton className="h-8 w-32" />
                    <WorkspaceSkeleton className="h-4 w-64" />
                </div>
                <WorkspaceSkeleton className="h-9 w-28 rounded-xl" />
            </div>

            {/* Tags Table Skeleton */}
            <WorkspaceCard padding="none">
                <div className="divide-y divide-[var(--workspace-border)]">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="flex items-center justify-between p-4">
                            <div className="space-y-1.5">
                                <WorkspaceSkeleton className="h-4 w-36" />
                                <WorkspaceSkeleton className="h-3 w-24" />
                            </div>
                            <div className="flex items-center gap-4">
                                <WorkspaceSkeleton className="h-5 w-16 rounded-full" />
                                <WorkspaceSkeleton className="h-8 w-16 rounded-lg" />
                            </div>
                        </div>
                    ))}
                </div>
            </WorkspaceCard>
        </div>
    );
}
