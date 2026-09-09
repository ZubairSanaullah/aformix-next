"use client";

import Link from "next/link";

import {
    Building2,
    ExternalLink,
    Mail,
    Target,
    User,
} from "lucide-react";

import {
    WorkspaceEmptyState,
    WorkspaceTable,
    WorkspaceTableBody,
    WorkspaceTableCell,
    WorkspaceTableHead,
    WorkspaceTableHeader,
    WorkspaceTableRow,
} from "@/components/workspace/ui";
import { formatDate } from "@/utils/format-date";

import DeleteLeadButton from "@/components/workspace/crm/leads/DeleteLeadButton";

interface LeadContact {
    id: string;
    firstName: string;
    lastName: string | null;
    email: string | null;
}

interface LeadCompany {
    id: string;
    name: string;
}

interface LeadOwner {
    id: string;
    name: string | null;
    email: string;
}

interface LeadCounts {
    activities: number;
    notes: number;
    deal: number;
}

export interface CRMLead {
    id: string;
    title: string;
    description: string | null;
    status:
    | "NEW"
    | "CONTACTED"
    | "QUALIFIED"
    | "CONVERTED"
    | "LOST";
    source:
    | "WEBSITE"
    | "LINKEDIN"
    | "INSTAGRAM"
    | "FACEBOOK"
    | "REFERRAL"
    | "EMAIL"
    | "COLD_OUTREACH"
    | "GOOGLE"
    | "OTHER"
    | null;
    value: unknown;
    contactId: string | null;
    companyId: string | null;
    ownerId: string;
    createdAt: Date;
    updatedAt: Date;
    contact: LeadContact | null;
    company: LeadCompany | null;
    owner: LeadOwner;
    _count: LeadCounts;
}

interface LeadTableProps {
    leads: CRMLead[];
    onAddLead?: () => void;
}

function formatValue(value: unknown) {
    if (
        value === null ||
        value === undefined
    ) {
        return "—";
    }

    const numericValue = Number(value);

    if (Number.isNaN(numericValue)) {
        return "—";
    }

    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 2,
    }).format(numericValue);
}

function formatStatus(
    status: CRMLead["status"]
) {
    const labels = {
        NEW: "New",
        CONTACTED: "Contacted",
        QUALIFIED: "Qualified",
        CONVERTED: "Converted",
        LOST: "Lost",
    };

    return labels[status];
}

function getStatusClasses(
    status: CRMLead["status"]
) {
    switch (status) {
        case "NEW":
            return "bg-[var(--workspace-primary-soft)] text-[var(--workspace-primary)]";

        case "CONTACTED":
            return "bg-blue-50 text-blue-700";

        case "QUALIFIED":
            return "bg-emerald-50 text-emerald-700";

        case "CONVERTED":
            return "bg-violet-50 text-violet-700";

        case "LOST":
            return "bg-red-50 text-red-700";

        default:
            return "bg-[var(--workspace-background)] text-[var(--workspace-text-muted)]";
    }
}

function formatSource(
    source: CRMLead["source"]
) {
    if (!source) {
        return "—";
    }

    const labels: Record<
        Exclude<CRMLead["source"], null>,
        string
    > = {
        WEBSITE: "Website",
        LINKEDIN: "LinkedIn",
        INSTAGRAM: "Instagram",
        FACEBOOK: "Facebook",
        REFERRAL: "Referral",
        EMAIL: "Email",
        COLD_OUTREACH: "Cold Outreach",
        GOOGLE: "Google",
        OTHER: "Other",
    };

    return labels[source];
}

export default function LeadTable({
    leads,
    onAddLead,
}: LeadTableProps) {
    if (!leads.length) {
        return (
            <WorkspaceEmptyState
                icon={Target}
                title="No leads found"
                description="No leads match your current filters. Add a lead or adjust your search criteria."
                actionLabel={onAddLead ? "Add Lead" : undefined}
                onAction={onAddLead}
            />
        );
    }

    return (
        <div className="space-y-4">
            {/* Desktop Table View */}
            <div className="hidden md:block">
                <WorkspaceTable>
                    <WorkspaceTableHeader>
                        <WorkspaceTableRow>
                            <WorkspaceTableHead>
                                Lead
                            </WorkspaceTableHead>

                            <WorkspaceTableHead>
                                Contact
                            </WorkspaceTableHead>

                            <WorkspaceTableHead>
                                Company
                            </WorkspaceTableHead>

                            <WorkspaceTableHead>
                                Source
                            </WorkspaceTableHead>

                            <WorkspaceTableHead>
                                Value
                            </WorkspaceTableHead>

                            <WorkspaceTableHead>
                                Status
                            </WorkspaceTableHead>

                            <WorkspaceTableHead>
                                Owner
                            </WorkspaceTableHead>

                            <WorkspaceTableHead>
                                Created
                            </WorkspaceTableHead>

                            <WorkspaceTableHead className="text-right">
                                Actions
                            </WorkspaceTableHead>
                        </WorkspaceTableRow>
                    </WorkspaceTableHeader>

                    <WorkspaceTableBody>
                        {leads.map((lead) => (
                            <WorkspaceTableRow
                                key={lead.id}
                            >
                                {/* Lead */}
                                <WorkspaceTableCell>
                                    <div className="min-w-[220px]">
                                        <Link
                                            href={`/workspace/crm/leads/${lead.id}`}
                                            className="group inline-flex items-center gap-2 text-xs font-semibold text-[var(--workspace-text)] transition-colors hover:text-[var(--workspace-primary)]"
                                        >
                                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[var(--workspace-primary-soft)] text-[var(--workspace-primary)]">
                                                <ExternalLink className="h-3.5 w-3.5" />
                                            </span>

                                            <span className="truncate">
                                                {lead.title}
                                            </span>
                                        </Link>

                                        {lead.description && (
                                            <div className="mt-1 pl-9 text-[10px] text-[var(--workspace-text-subtle)]">
                                                <span className="line-clamp-1">
                                                    {
                                                        lead.description
                                                    }
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </WorkspaceTableCell>

                                {/* Contact */}
                                <WorkspaceTableCell>
                                    {lead.contact ? (
                                        <div className="min-w-[150px]">
                                            <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--workspace-text)]">
                                                <User className="h-3.5 w-3.5 shrink-0 text-[var(--workspace-text-muted)]" />

                                                <span className="truncate">
                                                    {
                                                        lead
                                                            .contact
                                                            .firstName
                                                    }{" "}
                                                    {
                                                        lead
                                                            .contact
                                                            .lastName ??
                                                        ""
                                                    }
                                                </span>
                                            </div>

                                            {lead.contact.email && (
                                                <div className="mt-1 flex items-center gap-1.5 pl-5 text-[10px] text-[var(--workspace-text-subtle)]">
                                                    <Mail className="h-3 w-3" />

                                                    <span className="truncate">
                                                        {
                                                            lead
                                                                .contact
                                                                .email
                                                        }
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <span className="text-xs text-[var(--workspace-text-subtle)]">
                                            —
                                        </span>
                                    )}
                                </WorkspaceTableCell>

                                {/* Company */}
                                <WorkspaceTableCell>
                                    {lead.company ? (
                                        <Link
                                            href={`/workspace/crm/companies/${lead.company.id}`}
                                            className="inline-flex items-center gap-1.5 text-xs text-[var(--workspace-text-muted)] transition-colors hover:text-[var(--workspace-primary)]"
                                        >
                                            <Building2 className="h-3.5 w-3.5 shrink-0" />

                                            <span className="max-w-[150px] truncate">
                                                {
                                                    lead
                                                        .company
                                                        .name
                                                }
                                            </span>
                                        </Link>
                                    ) : (
                                        <span className="text-xs text-[var(--workspace-text-subtle)]">
                                            —
                                        </span>
                                    )}
                                </WorkspaceTableCell>

                                {/* Source */}
                                <WorkspaceTableCell>
                                    <span className="text-xs text-[var(--workspace-text-muted)]">
                                        {formatSource(
                                            lead.source
                                        )}
                                    </span>
                                </WorkspaceTableCell>

                                {/* Value */}
                                <WorkspaceTableCell>
                                    <span className="whitespace-nowrap text-xs font-medium text-[var(--workspace-text)]">
                                        {formatValue(
                                            lead.value
                                        )}
                                    </span>
                                </WorkspaceTableCell>

                                {/* Status */}
                                <WorkspaceTableCell>
                                    <span
                                        className={`inline-flex items-center rounded-full px-2 py-1 text-[10px] font-semibold ${getStatusClasses(
                                            lead.status
                                        )}`}
                                    >
                                        {formatStatus(
                                            lead.status
                                        )}
                                    </span>
                                </WorkspaceTableCell>

                                {/* Owner */}
                                <WorkspaceTableCell>
                                    <div className="min-w-[120px]">
                                        <span className="text-xs text-[var(--workspace-text-muted)]">
                                            {
                                                lead
                                                    .owner
                                                    .name
                                            }
                                        </span>
                                    </div>
                                </WorkspaceTableCell>

                                {/* Created */}
                                <WorkspaceTableCell>
                                    <span className="whitespace-nowrap text-xs text-[var(--workspace-text-muted)]">
                                        {formatDate(
                                            lead.createdAt
                                        )}
                                    </span>
                                </WorkspaceTableCell>

                                {/* Actions */}
                                <WorkspaceTableCell className="text-right">
                                    <div className="flex items-center justify-end gap-1">
                                        <Link
                                            href={`/workspace/crm/leads/${lead.id}`}
                                            aria-label={`View ${lead.title}`}
                                            title="View lead"
                                            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--workspace-text-muted)] transition-colors hover:bg-[var(--workspace-background)] hover:text-[var(--workspace-primary)]"
                                        >
                                            <ExternalLink className="h-3.5 w-3.5" />
                                        </Link>

                                        <DeleteLeadButton
                                            leadId={lead.id}
                                            leadTitle={lead.title}
                                        />
                                    </div>
                                </WorkspaceTableCell>
                            </WorkspaceTableRow>
                        ))}
                    </WorkspaceTableBody>
                </WorkspaceTable>
            </div>

            {/* Mobile Stacked Card View */}
            <div className="space-y-3 md:hidden">
                {leads.map((lead) => {
                    const contactName = lead.contact
                        ? [lead.contact.firstName, lead.contact.lastName]
                            .filter(Boolean)
                            .join(" ")
                        : null;

                    return (
                        <div
                            key={lead.id}
                            className="rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-3.5 shadow-sm transition-colors"
                        >
                            {/* Card Header: Title & Status */}
                            <div className="flex items-start justify-between gap-2.5">
                                <div className="min-w-0 flex-1">
                                    <Link
                                        href={`/workspace/crm/leads/${lead.id}`}
                                        className="block truncate text-sm font-semibold text-[var(--workspace-text)] transition-colors hover:text-[var(--workspace-primary)]"
                                    >
                                        {lead.title}
                                    </Link>
                                    {lead.description && (
                                        <p className="mt-0.5 line-clamp-1 text-xs text-[var(--workspace-text-muted)]">
                                            {lead.description}
                                        </p>
                                    )}
                                </div>
                                <div className="shrink-0">
                                    <span
                                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold ${getStatusClasses(
                                            lead.status
                                        )}`}
                                    >
                                        {formatStatus(lead.status)}
                                    </span>
                                </div>
                            </div>

                            {/* Metadata Grid */}
                            <div className="mt-2.5 grid grid-cols-3 gap-2 border-t border-[var(--workspace-border)]/60 pt-2 text-[11px] text-[var(--workspace-text-muted)]">
                                <div>
                                    <span className="block text-[10px] uppercase tracking-wider text-[var(--workspace-text-subtle)]">
                                        Value
                                    </span>
                                    <span className="block font-semibold text-[var(--workspace-text)]">
                                        {formatValue(lead.value)}
                                    </span>
                                </div>
                                <div className="min-w-0">
                                    <span className="block text-[10px] uppercase tracking-wider text-[var(--workspace-text-subtle)]">
                                        Source
                                    </span>
                                    <span className="block truncate font-medium text-[var(--workspace-text)]">
                                        {formatSource(lead.source)}
                                    </span>
                                </div>
                                <div>
                                    <span className="block text-[10px] uppercase tracking-wider text-[var(--workspace-text-subtle)]">
                                        Created
                                    </span>
                                    <span className="block font-medium text-[var(--workspace-text)]">
                                        {formatDate(lead.createdAt)}
                                    </span>
                                </div>
                            </div>

                            {/* Additional CRM Details: Contact & Company */}
                            {(contactName || lead.company || lead.owner?.name) && (
                                <div className="mt-2 space-y-1.5 border-t border-[var(--workspace-border)]/60 pt-2 text-xs">
                                    {contactName && (
                                        <div className="flex items-center gap-2">
                                            <User className="h-3.5 w-3.5 shrink-0 text-[var(--workspace-text-subtle)]" />
                                            <span className="truncate font-medium text-[var(--workspace-text)]">
                                                {contactName}
                                            </span>
                                            {lead.contact?.email && (
                                                <a
                                                    href={`mailto:${lead.contact.email}`}
                                                    className="truncate text-[var(--workspace-text-muted)] hover:text-[var(--workspace-primary)]"
                                                >
                                                    ({lead.contact.email})
                                                </a>
                                            )}
                                        </div>
                                    )}
                                    {lead.company && (
                                        <div className="flex items-center gap-2">
                                            <Building2 className="h-3.5 w-3.5 shrink-0 text-[var(--workspace-text-subtle)]" />
                                            <Link
                                                href={`/workspace/crm/companies/${lead.company.id}`}
                                                className="truncate font-medium text-[var(--workspace-text-muted)] transition-colors hover:text-[var(--workspace-primary)]"
                                            >
                                                {lead.company.name}
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Card Footer: Action Buttons */}
                            <div className="mt-3 flex items-center justify-end gap-2 border-t border-[var(--workspace-border)]/60 pt-2.5">
                                <Link
                                    href={`/workspace/crm/leads/${lead.id}`}
                                    aria-label={`View ${lead.title}`}
                                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--workspace-border)] bg-[var(--workspace-surface)] px-3 text-xs font-medium text-[var(--workspace-text)] transition-colors hover:bg-[var(--workspace-background)] hover:text-[var(--workspace-primary)]"
                                >
                                    <ExternalLink className="h-3.5 w-3.5" />
                                    <span>View</span>
                                </Link>

                                <DeleteLeadButton
                                    leadId={lead.id}
                                    leadTitle={lead.title}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
