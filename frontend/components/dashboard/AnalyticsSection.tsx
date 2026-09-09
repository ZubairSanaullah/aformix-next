"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import ChartCard from "./ChartCard";
import type { ProjectGrowthDataPoint } from "./ProjectGrowthChart";

const ProjectGrowthChart = dynamic(
    () => import("./ProjectGrowthChart"),
    {
        ssr: false,
        loading: () => (
            <div className="flex h-[280px] w-full items-center justify-center p-4">
                <div className="h-full w-full animate-pulse rounded-lg bg-[var(--workspace-surface-subtle)]" />
            </div>
        ),
    }
);

interface AnalyticsSectionProps {
    projectGrowthData?: ProjectGrowthDataPoint[];
}

export default function AnalyticsSection({ projectGrowthData }: AnalyticsSectionProps) {
    return (
        <section>
            <div className="mb-4 flex items-end justify-between gap-4">
                <div>
                    <h2 className="text-sm font-semibold tracking-tight text-[var(--workspace-text)]">
                        Performance
                    </h2>

                    <p className="mt-1 text-xs text-[var(--workspace-text-muted)]">
                        Track how your workspace is growing over time.
                    </p>
                </div>

                <Link
                    href="/workspace/analytics"
                    className="
                        hidden
                        text-[10px]
                        font-medium
                        text-[var(--workspace-text-muted)]
                        transition-colors
                        hover:text-[var(--workspace-primary)]
                        sm:block
                    "
                >
                    View analytics
                </Link>
            </div>

            <ChartCard
                title="Workspace Growth"
                description="Project activity over the last five months."
            >
                <ProjectGrowthChart data={projectGrowthData} />
            </ChartCard>
        </section>
    );
}