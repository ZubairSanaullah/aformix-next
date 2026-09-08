import {
    WorkspaceBreadcrumbs,
    WorkspaceCard,
    WorkspaceSkeleton,
} from "@/components/workspace/ui";

export default function ContactDetailLoading() {
    return (
        <div className="space-y-6">
            <WorkspaceBreadcrumbs
                items={[
                    { label: "CRM", href: "/workspace/crm" },
                    { label: "Contacts", href: "/workspace/crm/contacts" },
                    { label: "Loading..." },
                ]}
            />

            {/* Contact Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                    <WorkspaceSkeleton className="h-14 w-14 rounded-full shrink-0" />
                    <div className="space-y-2">
                        <div className="flex items-center gap-3">
                            <WorkspaceSkeleton className="h-7 w-48 rounded-lg" />
                            <WorkspaceSkeleton className="h-6 w-20 rounded-full" />
                        </div>
                        <WorkspaceSkeleton className="h-4 w-36" />
                    </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                    <WorkspaceSkeleton className="h-9 w-20 rounded-xl" />
                    <WorkspaceSkeleton className="h-9 w-20 rounded-xl" />
                </div>
            </div>

            {/* 2-Column Detail Layout */}
            <div className="grid gap-6 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                    <WorkspaceCard padding="lg" className="space-y-4">
                        <WorkspaceSkeleton className="h-5 w-36" />
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-1">
                                <WorkspaceSkeleton className="h-3.5 w-16" />
                                <WorkspaceSkeleton className="h-4 w-44" />
                            </div>
                            <div className="space-y-1">
                                <WorkspaceSkeleton className="h-3.5 w-16" />
                                <WorkspaceSkeleton className="h-4 w-32" />
                            </div>
                            <div className="space-y-1">
                                <WorkspaceSkeleton className="h-3.5 w-20" />
                                <WorkspaceSkeleton className="h-4 w-36" />
                            </div>
                        </div>
                    </WorkspaceCard>

                    <WorkspaceCard padding="lg" className="space-y-3">
                        <WorkspaceSkeleton className="h-5 w-32" />
                        <div className="space-y-3">
                            {Array.from({ length: 3 }).map((_, i) => (
                                <div
                                    key={i}
                                    className="flex items-start gap-3 rounded-lg border border-[var(--workspace-border)] p-3"
                                >
                                    <WorkspaceSkeleton className="h-8 w-8 rounded-full shrink-0" />
                                    <div className="flex-1 space-y-1.5">
                                        <WorkspaceSkeleton className="h-4 w-40" />
                                        <WorkspaceSkeleton className="h-3 w-28" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </WorkspaceCard>
                </div>

                <div className="space-y-6">
                    <WorkspaceCard padding="md" className="space-y-4">
                        <WorkspaceSkeleton className="h-5 w-28" />
                        <div className="divide-y divide-[var(--workspace-border)]">
                            {Array.from({ length: 4 }).map((_, i) => (
                                <div key={i} className="flex items-center justify-between py-2.5">
                                    <WorkspaceSkeleton className="h-3.5 w-20" />
                                    <WorkspaceSkeleton className="h-3.5 w-28" />
                                </div>
                            ))}
                        </div>
                    </WorkspaceCard>
                </div>
            </div>
        </div>
    );
}
