import {
    WorkspaceBreadcrumbs,
    WorkspaceCard,
    WorkspacePageHeader,
    WorkspaceSkeleton,
} from "@/components/workspace/ui";

export default function TransactionDetailLoading() {
    return (
        <div className="space-y-6">
            <WorkspaceBreadcrumbs
                items={[
                    { label: "Finance", href: "/workspace/finance" },
                    { label: "Transactions", href: "/workspace/finance/transactions" },
                    { label: "Loading..." },
                ]}
            />

            <WorkspacePageHeader
                title="Transaction Details"
                description="View and manage transaction details."
            />

            <div className="max-w-3xl space-y-6">
                <WorkspaceCard padding="lg" className="space-y-5">
                    {/* Amount & Type */}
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

                    {/* Category & Company */}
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

                    {/* Dates */}
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <WorkspaceSkeleton className="h-4 w-28" />
                            <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                        </div>
                        <div className="space-y-2">
                            <WorkspaceSkeleton className="h-4 w-20" />
                            <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                        </div>
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <WorkspaceSkeleton className="h-4 w-24" />
                        <WorkspaceSkeleton className="h-20 w-full rounded-lg" />
                    </div>
                </WorkspaceCard>

                {/* Actions */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <WorkspaceSkeleton className="h-9 w-24 rounded-xl" />
                        <WorkspaceSkeleton className="h-9 w-24 rounded-xl" />
                    </div>
                    <WorkspaceSkeleton className="h-9 w-28 rounded-xl" />
                </div>
            </div>
        </div>
    );
}
