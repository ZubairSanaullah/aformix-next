import {
    WorkspaceCard,
    WorkspaceEmptyState,
    WorkspaceSectionHeader,
} from "@/components/workspace/ui";

export interface PipelineStageData {
    name: string;
    count: number;
    value: string;
    percentage: number;
}

interface CRMPipelineOverviewProps {
    stages?: PipelineStageData[];
}

export default function CRMPipelineOverview({ stages = [] }: CRMPipelineOverviewProps) {
    return (
        <WorkspaceCard className="p-5">
            <WorkspaceSectionHeader
                title="Pipeline Overview"
                description="Track deals across your current sales pipeline."
            />

            {stages.length === 0 ? (
                <div className="mt-5">
                    <WorkspaceEmptyState
                        title="No pipeline stages yet"
                        description="Configure pipelines and stages in Deals to visualize pipeline progress."
                    />
                </div>
            ) : (
                <div className="mt-5 space-y-4">
                    {stages.map((stage) => (
                        <div key={stage.name}>
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex min-w-0 items-center gap-2">
                                    <span className="text-xs font-medium text-[var(--workspace-text)]">
                                        {stage.name}
                                    </span>

                                    <span className="rounded-full bg-[var(--workspace-background)] px-2 py-0.5 text-[10px] font-medium text-[var(--workspace-text-muted)]">
                                        {stage.count}
                                    </span>
                                </div>

                                <span className="shrink-0 text-xs font-medium text-[var(--workspace-text-muted)]">
                                    {stage.value}
                                </span>
                            </div>

                            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--workspace-background)]">
                                <div
                                    className="h-full rounded-full bg-[var(--workspace-primary)] transition-all duration-300"
                                    style={{
                                        width: `${Math.min(Math.max(stage.percentage, stage.count > 0 ? 5 : 0), 100)}%`,
                                    }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </WorkspaceCard>
    );
}