import Link from "next/link";
import { redirect } from "next/navigation";
import CRMNavigation from "@/components/workspace/crm/CRMNavigation";
import CRMMetricCards from "@/components/workspace/crm/CRMMetricCards";
import CRMPipelineOverview from "@/components/workspace/crm/CRMPipelineOverview";
import CRMRecentActivity from "@/components/workspace/crm/CRMRecentActivity";
import CRMRecentLeads from "@/components/workspace/crm/CRMRecentLeads";
import CRMUpcomingActivities from "@/components/workspace/crm/CRMUpcomingActivities";
import { getCRMOverviewMetrics } from "@/lib/services/crm";
import { requireAdmin, isAuthorizationError } from "@/lib/auth/authorization";
import { AccessRestricted } from "@/components/workspace/ui";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/utils/format-date";

export default async function CRMPage() {
    try {
        await requireAdmin();
    } catch (error) {
        if (isAuthorizationError(error)) {
            if (error.status === 401) redirect("/login");
            return (
                <AccessRestricted
                    title="CRM"
                    description="Manage contacts, companies, leads, and deals from one centralized workspace."
                    message="Only administrators can access the CRM module."
                />
            );
        }
        throw error;
    }

    const [
        metrics,
        defaultPipeline,
        recentCrmActivities,
        recentLeads,
        upcomingActivities,
    ] = await Promise.all([
        getCRMOverviewMetrics(),
        prisma.pipeline.findFirst({
            include: {
                stages: {
                    include: {
                        deals: {
                            select: { value: true, closedAt: true },
                        },
                    },
                    orderBy: { order: "asc" },
                },
            },
            orderBy: { createdAt: "asc" },
        }),
        prisma.activity.findMany({
            take: 5,
            orderBy: { createdAt: "desc" },
            include: {
                contact: { select: { firstName: true, lastName: true } },
                company: { select: { name: true } },
                deal: { select: { title: true } },
            },
        }),
        prisma.lead.findMany({
            take: 5,
            orderBy: { createdAt: "desc" },
            include: {
                company: { select: { name: true } },
                contact: { select: { firstName: true, lastName: true } },
            },
        }),
        prisma.activity.findMany({
            where: {
                completedAt: null,
                dueAt: { not: null },
            },
            take: 5,
            orderBy: { dueAt: "asc" },
        }),
    ]);

    const totalDeals =
        defaultPipeline?.stages.reduce(
            (sum, s) => sum + s.deals.length,
            0
        ) || 0;

    const pipelineStages = (defaultPipeline?.stages || []).map((stage) => {
        const stageVal = stage.deals.reduce(
            (sum, d) => sum + (Number(d.value) || 0),
            0
        );
        return {
            id: stage.id,
            name: stage.name,
            count: stage.deals.length,
            value: new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
                maximumFractionDigits: 0,
            }).format(stageVal),
            percentage:
                totalDeals > 0
                    ? Math.round((stage.deals.length / totalDeals) * 100)
                    : 0,
        };
    });

    const formattedRecentActivities = recentCrmActivities.map((act) => {
        const target = act.contact
            ? `${act.contact.firstName} ${act.contact.lastName}`
            : act.company
                ? act.company.name
                : act.deal
                    ? act.deal.title
                    : null;

        return {
            id: act.id,
            type: act.type,
            title: act.title,
            description: target
                ? `${target}${act.description ? ` · ${act.description}` : ""}`
                : act.description || "No description",
            time: formatDate(act.createdAt),
        };
    });

    const formattedLeads = recentLeads.map((lead) => ({
        id: lead.id,
        name:
            lead.title ||
            (lead.contact
                ? `${lead.contact.firstName} ${lead.contact.lastName}`
                : "Untitled Lead"),
        company:
            lead.company?.name ||
            (lead.contact
                ? `${lead.contact.firstName} ${lead.contact.lastName}`
                : "No company"),
        status: lead.status,
    }));

    const formattedUpcoming = upcomingActivities.map((act) => ({
        id: act.id,
        title: act.title,
        date: act.dueAt ? formatDate(act.dueAt) : "—",
        type: act.type,
    }));

    return (
        <div className="space-y-6">
            <CRMNavigation />

            <header>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-xs font-medium text-[var(--workspace-primary)]">
                            CRM
                        </p>

                        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[var(--workspace-text)]">
                            Customer relationship management
                        </h1>

                        <p className="mt-1.5 max-w-2xl text-sm leading-6 text-[var(--workspace-text-muted)]">
                            Manage contacts, companies, leads, and deals from one
                            centralized workspace.
                        </p>
                    </div>

                    <Link
                        href="/workspace/crm/contacts/create"
                        className="
                            inline-flex
                            h-9
                            shrink-0
                            items-center
                            justify-center
                            rounded-lg
                            bg-[var(--workspace-primary)]
                            px-3.5
                            text-xs
                            font-semibold
                            text-white
                            shadow-sm
                            transition-all
                            duration-150
                            hover:opacity-90
                            focus:outline-none
                            focus:ring-2
                            focus:ring-[var(--workspace-primary)]
                            focus:ring-offset-2
                            focus:ring-offset-[var(--workspace-background)]
                        "
                    >
                        Add Contact
                    </Link>
                </div>
            </header>

            <CRMMetricCards metrics={metrics} />

            <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
                <CRMPipelineOverview stages={pipelineStages} />

                <CRMRecentActivity activities={formattedRecentActivities} />
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
                <CRMRecentLeads leads={formattedLeads} />
                <CRMUpcomingActivities activities={formattedUpcoming} />
            </div>
        </div>
    );
}