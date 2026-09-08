import {
    WorkspaceBreadcrumbs,
    WorkspaceCard,
    WorkspacePageHeader,
    WorkspaceSkeleton,
} from "@/components/workspace/ui";

export default function CreatePortfolioProjectLoading() {
    return (
        <div className="space-y-6">
            <WorkspaceBreadcrumbs
                items={[
                    { label: "Portfolio", href: "/workspace/portfolio" },
                    { label: "Create Project" },
                ]}
            />

            <WorkspacePageHeader
                title="Create Project"
                description="Add a new project to your portfolio."
            />

            <div className="space-y-5">
                {Array.from({ length: 4 }).map((_, index) => (
                    <WorkspaceCard key={index} padding="lg">
                        <div className="space-y-4">
                            <WorkspaceSkeleton className="h-5 w-40" />
                            <div className="grid gap-4 sm:grid-cols-2">
                                <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                                <WorkspaceSkeleton className="h-10 w-full rounded-lg" />
                            </div>
                        </div>
                    </WorkspaceCard>
                ))}
            </div>
        </div>
    );
}
