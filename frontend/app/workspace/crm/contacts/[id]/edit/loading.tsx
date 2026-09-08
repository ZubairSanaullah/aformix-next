import {
    WorkspaceBreadcrumbs,
    WorkspaceCard,
    WorkspacePageHeader,
    WorkspaceSkeleton,
} from "@/components/workspace/ui";

export default function EditContactLoading() {
    return (
        <div className="space-y-6">
            <WorkspaceBreadcrumbs
                items={[
                    { label: "CRM", href: "/workspace/crm" },
                    { label: "Contacts", href: "/workspace/crm/contacts" },
                    { label: "Edit" },
                ]}
            />

            <WorkspacePageHeader
                title="Edit Contact"
                description="Update contact information and details."
            />

            <div className="max-w-3xl">
                <WorkspaceCard padding="lg" className="space-y-5">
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

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <WorkspaceSkeleton className="h-4 w-20" />
                            <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                        </div>
                        <div className="space-y-2">
                            <WorkspaceSkeleton className="h-4 w-16" />
                            <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                        <WorkspaceSkeleton className="h-9 w-20 rounded-xl" />
                        <WorkspaceSkeleton className="h-9 w-28 rounded-xl" />
                    </div>
                </WorkspaceCard>
            </div>
        </div>
    );
}
