import Link from "next/link";
import {
    WorkspaceBadge,
    WorkspaceCard,
    WorkspaceEmptyState,
    WorkspaceSectionHeader,
} from "@/components/workspace/ui";

export interface CRMRecentLeadItem {
    id: string;
    name: string;
    company: string;
    status: string;
}

interface CRMRecentLeadsProps {
    leads?: CRMRecentLeadItem[];
}

export default function CRMRecentLeads({ leads = [] }: CRMRecentLeadsProps) {
    return (
        <WorkspaceCard className="p-5">
            <WorkspaceSectionHeader
                title="Recent Leads"
                description="Your latest CRM leads and their current status."
            />

            {leads.length === 0 ? (
                <div className="mt-4">
                    <WorkspaceEmptyState
                        title="No leads yet"
                        description="New leads will appear here once they are added to your CRM."
                    />
                </div>
            ) : (
                <div className="mt-4 divide-y divide-[var(--workspace-border)]">
                    {leads.map((lead) => (
                        <Link
                            key={lead.id}
                            href={`/workspace/crm/leads/${lead.id}`}
                            className="group flex items-center justify-between gap-3 py-3 transition-colors hover:opacity-80"
                        >
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-xs font-medium text-[var(--workspace-text)] group-hover:text-[var(--workspace-primary)]">
                                    {lead.name}
                                </p>

                                <p className="mt-0.5 truncate text-[11px] text-[var(--workspace-text-subtle)]">
                                    {lead.company}
                                </p>
                            </div>

                            <WorkspaceBadge>
                                {lead.status}
                            </WorkspaceBadge>
                        </Link>
                    ))}
                </div>
            )}
        </WorkspaceCard>
    );
}