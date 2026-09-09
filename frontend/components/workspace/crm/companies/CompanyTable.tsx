"use client";

import Link from "next/link";
import {
    Building2,
    ExternalLink,
    Mail,
    MapPin,
    Phone,
} from "lucide-react";

import {
    WorkspaceTable,
    WorkspaceTableBody,
    WorkspaceTableCell,
    WorkspaceTableHead,
    WorkspaceTableHeader,
    WorkspaceEmptyState,
    WorkspaceTableRow,
} from "@/components/workspace/ui";
import { formatDate } from "@/utils/format-date";

import CompanyStatusBadge from "./CompanyStatusBadge";

interface CompanyOwner {
    id: string;
    name: string | null;
    email: string;
}

interface CompanyCounts {
    contacts: number;
    leads: number;
    deals: number;
}

export interface CRMCompany {
    id: string;
    name: string;
    website: string | null;
    industry: string | null;
    size: string | null;
    phone: string | null;
    email: string | null;
    location: string | null;
    description: string | null;
    status: "ACTIVE" | "INACTIVE" | "ARCHIVED";
    ownerId: string;
    createdAt: Date;
    updatedAt: Date;
    owner: CompanyOwner;
    _count: CompanyCounts;
}

interface CompanyTableProps {
    companies: CRMCompany[];
    onAddCompany?: () => void;
}

export default function CompanyTable({
    companies,
    onAddCompany,
}: CompanyTableProps) {
    if (!companies.length) {
        return (
            <WorkspaceEmptyState
                icon={Building2}
                title="No companies found"
                description="No companies match your current filters. Add a company or adjust your search criteria."
                actionLabel={onAddCompany ? "Add Company" : undefined}
                onAction={onAddCompany}
            />
        );
    }

    return (
        <div>
            {/* Desktop Table View */}
            <div className="hidden md:block">
                <WorkspaceTable>
                    <WorkspaceTableHeader>
                        <WorkspaceTableRow>
                            <WorkspaceTableHead>
                                Company
                            </WorkspaceTableHead>

                            <WorkspaceTableHead>
                                Industry
                            </WorkspaceTableHead>

                            <WorkspaceTableHead>
                                Location
                            </WorkspaceTableHead>

                            <WorkspaceTableHead>
                                Contacts
                            </WorkspaceTableHead>

                            <WorkspaceTableHead>
                                Leads
                            </WorkspaceTableHead>

                            <WorkspaceTableHead>
                                Deals
                            </WorkspaceTableHead>

                            <WorkspaceTableHead>
                                Status
                            </WorkspaceTableHead>

                            <WorkspaceTableHead>
                                Created
                            </WorkspaceTableHead>

                            <WorkspaceTableHead>
                                Actions
                            </WorkspaceTableHead>
                        </WorkspaceTableRow>
                    </WorkspaceTableHeader>

                    <WorkspaceTableBody>
                        {companies.map((company) => (
                            <WorkspaceTableRow key={company.id}>
                                {/* Company */}
                                <WorkspaceTableCell>
                                    <div className="min-w-[220px]">
                                        <Link
                                            href={`/workspace/crm/companies/${company.id}`}
                                            className="group inline-flex items-center gap-2 text-xs font-semibold text-[var(--workspace-text)] transition-colors hover:text-[var(--workspace-primary)]"
                                        >
                                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[var(--workspace-primary-soft)] text-[var(--workspace-primary)]">
                                                <Building2 className="h-3.5 w-3.5" />
                                            </span>

                                            <span className="truncate">
                                                {company.name}
                                            </span>
                                        </Link>

                                        {company.email && (
                                            <div className="mt-1 flex items-center gap-1.5 pl-9 text-[10px] text-[var(--workspace-text-subtle)]">
                                                <Mail className="h-3 w-3" />
                                                <span className="truncate">
                                                    {company.email}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </WorkspaceTableCell>

                                {/* Industry */}
                                <WorkspaceTableCell>
                                    <span className="text-xs text-[var(--workspace-text-muted)]">
                                        {company.industry || "—"}
                                    </span>
                                </WorkspaceTableCell>

                                {/* Location */}
                                <WorkspaceTableCell>
                                    {company.location ? (
                                        <div className="flex items-center gap-1.5 text-xs text-[var(--workspace-text-muted)]">
                                            <MapPin className="h-3.5 w-3.5 shrink-0" />
                                            <span className="max-w-[160px] truncate">
                                                {company.location}
                                            </span>
                                        </div>
                                    ) : (
                                        <span className="text-xs text-[var(--workspace-text-subtle)]">
                                            —
                                        </span>
                                    )}
                                </WorkspaceTableCell>

                                {/* Contacts */}
                                <WorkspaceTableCell>
                                    <span className="text-xs font-medium text-[var(--workspace-text)]">
                                        {company._count.contacts}
                                    </span>
                                </WorkspaceTableCell>

                                {/* Leads */}
                                <WorkspaceTableCell>
                                    <span className="text-xs font-medium text-[var(--workspace-text)]">
                                        {company._count.leads}
                                    </span>
                                </WorkspaceTableCell>

                                {/* Deals */}
                                <WorkspaceTableCell>
                                    <span className="text-xs font-medium text-[var(--workspace-text)]">
                                        {company._count.deals}
                                    </span>
                                </WorkspaceTableCell>

                                {/* Status */}
                                <WorkspaceTableCell>
                                    <CompanyStatusBadge status={company.status} />
                                </WorkspaceTableCell>

                                {/* Created */}
                                <WorkspaceTableCell>
                                    <span className="whitespace-nowrap text-xs text-[var(--workspace-text-muted)]">
                                        {formatDate(company.createdAt)}
                                    </span>
                                </WorkspaceTableCell>

                                {/* Actions */}
                                <WorkspaceTableCell>
                                    <div className="flex items-center gap-1">
                                        <Link
                                            href={`/workspace/crm/companies/${company.id}`}
                                            aria-label={`View ${company.name}`}
                                            title="View company"
                                            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--workspace-text-muted)] transition-colors hover:bg-[var(--workspace-background)] hover:text-[var(--workspace-primary)]"
                                        >
                                            <ExternalLink className="h-3.5 w-3.5" />
                                        </Link>

                                        {company.phone && (
                                            <a
                                                href={`tel:${company.phone}`}
                                                aria-label={`Call ${company.name}`}
                                                title="Call company"
                                                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--workspace-text-muted)] transition-colors hover:bg-[var(--workspace-background)] hover:text-[var(--workspace-text)]"
                                            >
                                                <Phone className="h-3.5 w-3.5" />
                                            </a>
                                        )}
                                    </div>
                                </WorkspaceTableCell>
                            </WorkspaceTableRow>
                        ))}
                    </WorkspaceTableBody>
                </WorkspaceTable>
            </div>

            {/* Mobile Stacked Cards */}
            <div className="space-y-3 md:hidden">
                {companies.map((company) => (
                    <div
                        key={company.id}
                        className="rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-4 shadow-sm transition-shadow hover:shadow-md"
                    >
                        {/* Card Header: Company Name & Status Badge */}
                        <div className="flex items-start justify-between gap-2">
                            <Link
                                href={`/workspace/crm/companies/${company.id}`}
                                className="group flex items-center gap-2.5 min-w-0"
                            >
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--workspace-primary-soft)] text-[var(--workspace-primary)]">
                                    <Building2 className="h-4 w-4" />
                                </span>
                                <span className="truncate text-sm font-semibold text-[var(--workspace-text)] group-hover:text-[var(--workspace-primary)]">
                                    {company.name}
                                </span>
                            </Link>

                            <CompanyStatusBadge status={company.status} />
                        </div>

                        {/* Industry & Location */}
                        {(company.industry || company.location) && (
                            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--workspace-text-muted)]">
                                {company.industry && (
                                    <span>{company.industry}</span>
                                )}
                                {company.industry && company.location && (
                                    <span className="text-[var(--workspace-text-subtle)]">•</span>
                                )}
                                {company.location && (
                                    <span className="inline-flex items-center gap-1">
                                        <MapPin className="h-3 w-3 shrink-0 text-[var(--workspace-text-subtle)]" />
                                        <span className="max-w-[200px] truncate">{company.location}</span>
                                    </span>
                                )}
                            </div>
                        )}

                        {/* Metrics Grid */}
                        <div className="mt-3 grid grid-cols-3 gap-2 rounded-lg bg-[var(--workspace-background)]/60 p-2.5 text-center text-xs">
                            <div>
                                <span className="block text-[10px] font-medium uppercase tracking-wider text-[var(--workspace-text-subtle)]">
                                    Contacts
                                </span>
                                <span className="mt-0.5 block font-semibold text-[var(--workspace-text)]">
                                    {company._count.contacts}
                                </span>
                            </div>
                            <div>
                                <span className="block text-[10px] font-medium uppercase tracking-wider text-[var(--workspace-text-subtle)]">
                                    Leads
                                </span>
                                <span className="mt-0.5 block font-semibold text-[var(--workspace-text)]">
                                    {company._count.leads}
                                </span>
                            </div>
                            <div>
                                <span className="block text-[10px] font-medium uppercase tracking-wider text-[var(--workspace-text-subtle)]">
                                    Deals
                                </span>
                                <span className="mt-0.5 block font-semibold text-[var(--workspace-text)]">
                                    {company._count.deals}
                                </span>
                            </div>
                        </div>

                        {/* Contact details */}
                        {company.email && (
                            <div className="mt-2.5 flex items-center gap-2 border-t border-[var(--workspace-border)]/60 pt-2 text-xs text-[var(--workspace-text-muted)]">
                                <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--workspace-text-subtle)]" />
                                <a
                                    href={`mailto:${company.email}`}
                                    className="truncate hover:text-[var(--workspace-primary)]"
                                >
                                    {company.email}
                                </a>
                            </div>
                        )}

                        {/* Card Footer: Date & Actions */}
                        <div className="mt-3 flex items-center justify-between border-t border-[var(--workspace-border)]/60 pt-2.5">
                            <span className="text-xs text-[var(--workspace-text-subtle)]">
                                {formatDate(company.createdAt)}
                            </span>

                            <div className="flex items-center gap-2">
                                {company.phone && (
                                    <a
                                        href={`tel:${company.phone}`}
                                        aria-label={`Call ${company.name}`}
                                        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--workspace-border)] bg-[var(--workspace-surface)] px-2.5 text-xs font-medium text-[var(--workspace-text)] transition-colors hover:bg-[var(--workspace-background)] hover:text-[var(--workspace-primary)]"
                                    >
                                        <Phone className="h-3.5 w-3.5" />
                                        <span>Call</span>
                                    </a>
                                )}

                                <Link
                                    href={`/workspace/crm/companies/${company.id}`}
                                    aria-label={`View ${company.name}`}
                                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--workspace-border)] bg-[var(--workspace-surface)] px-3 text-xs font-medium text-[var(--workspace-text)] transition-colors hover:bg-[var(--workspace-background)] hover:text-[var(--workspace-primary)]"
                                >
                                    <ExternalLink className="h-3.5 w-3.5" />
                                    <span>View</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}