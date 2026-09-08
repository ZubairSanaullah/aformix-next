import {
    WorkspaceBreadcrumbs,
    WorkspaceCard,
    WorkspacePageHeader,
    WorkspaceSkeleton,
} from "@/components/workspace/ui";

export default function NewImportLoading() {
    return (
        <div className="space-y-6">
            <WorkspaceBreadcrumbs
                items={[
                    { label: "Finance", href: "/workspace/finance" },
                    { label: "Imports", href: "/workspace/finance/imports" },
                    { label: "New" },
                ]}
            />

            <WorkspacePageHeader
                title="Upload Import"
                description="Import financial transactions from a CSV or Excel file."
            />

            {/* Dropzone Skeleton */}
            <WorkspaceCard padding="lg">
                <div className="flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-[var(--workspace-border)] p-12 text-center">
                    <WorkspaceSkeleton className="h-12 w-12 rounded-xl" />
                    <WorkspaceSkeleton className="h-5 w-48" />
                    <WorkspaceSkeleton className="h-4 w-72" />
                    <WorkspaceSkeleton className="h-9 w-32 rounded-xl mt-2" />
                </div>
            </WorkspaceCard>

            {/* Guide Card */}
            <WorkspaceCard padding="md" className="space-y-3">
                <WorkspaceSkeleton className="h-4 w-40" />
                <div className="space-y-2">
                    <WorkspaceSkeleton className="h-3.5 w-full" />
                    <WorkspaceSkeleton className="h-3.5 w-5/6" />
                </div>
            </WorkspaceCard>
        </div>
    );
}
