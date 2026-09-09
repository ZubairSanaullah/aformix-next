"use client";

import Link from "next/link";
import {
    Building2,
    CalendarDays,
    ExternalLink,
    Target,
    BriefcaseBusiness,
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

import DeleteActivityButton from "@/components/workspace/crm/activities/DeleteActivityButton";
import ActivityCompleteToggle from "@/components/workspace/crm/activities/ActivityCompleteToggle";
import ActivityStatusBadge, {
    ActivityTypeIcon,
    formatActivityType,
    type ActivityType,
} from "@/components/workspace/crm/activities/ActivityStatusBadge";

interface ActivityContact {
    id: string;
    firstName: string;
    lastName: string | null;
}

interface ActivityCompany {
    id: string;
    name: string;
}

interface ActivityLead {
    id: string;
    title: string;
}

interface ActivityDeal {
    id: string;
    title: string;
}

interface ActivityOwner {
    id: string;
    name: string | null;
    email: string;
}

export interface CRMActivity {
    id: string;
    type: ActivityType;
    title: string;
    description: string | null;
    dueAt: string | null;
    completedAt: string | null;
    createdAt: string;
    contact: ActivityContact | null;
    company: ActivityCompany | null;
    lead: ActivityLead | null;
    deal: ActivityDeal | null;
    user: ActivityOwner;
}

interface ActivityTableProps {
    activities: CRMActivity[];
    onAddActivity?: () => void;
}

function RelatedTo({ activity }: { activity: CRMActivity }) {
    const items: {
        href: string;
        label: string;
        icon: typeof Building2;
    }[] = [];

    if (activity.contact) {
        const name = [
            activity.contact.firstName,
            activity.contact.lastName,
        ]
            .filter(Boolean)
            .join(" ");

        items.push({
            href: `/workspace/crm/contacts/${activity.contact.id}`,
            label: name || "Contact",
            icon: User,
        });
    }

    if (activity.company) {
        items.push({
            href: `/workspace/crm/companies/${activity.company.id}`,
            label: activity.company.name,
            icon: Building2,
        });
    }

    if (activity.lead) {
        items.push({
            href: `/workspace/crm/leads/${activity.lead.id}`,
            label: activity.lead.title,
            icon: Target,
        });
    }

    if (activity.deal) {
        items.push({
            href: `/workspace/crm/deals/${activity.deal.id}`,
            label: activity.deal.title,
            icon: BriefcaseBusiness,
        });
    }

    if (items.length === 0) {
        return (
            <span className="text-xs text-[var(--workspace-text-subtle)]">
                —
            </span>
        );
    }

    return (
        <div className="flex flex-col gap-1">
            {items.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-xs text-[var(--workspace-text-muted)] transition-colors hover:text-[var(--workspace-primary)]"
                >
                    <item.icon className="h-3 w-3 shrink-0" />
                    <span className="max-w-[140px] truncate">
                        {item.label}
                    </span>
                </Link>
            ))}
        </div>
    );
}

export default function ActivityTable({
    activities,
    onAddActivity,
}: ActivityTableProps) {
    if (!activities.length) {
        return (
            <WorkspaceEmptyState
                icon={CalendarDays}
                title="No activities found"
                description="No activities match your current filters. Log an activity or adjust your search criteria."
                actionLabel={onAddActivity ? "Log Activity" : undefined}
                onAction={onAddActivity}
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
                            <WorkspaceTableHead>Done</WorkspaceTableHead>
                            <WorkspaceTableHead>Activity</WorkspaceTableHead>
                            <WorkspaceTableHead>Related To</WorkspaceTableHead>
                            <WorkspaceTableHead>Due</WorkspaceTableHead>
                            <WorkspaceTableHead>Status</WorkspaceTableHead>
                            <WorkspaceTableHead>Owner</WorkspaceTableHead>
                            <WorkspaceTableHead>Actions</WorkspaceTableHead>
                        </WorkspaceTableRow>
                    </WorkspaceTableHeader>

                    <WorkspaceTableBody>
                        {activities.map((activity) => (
                            <WorkspaceTableRow key={activity.id}>
                                {/* Done */}
                                <WorkspaceTableCell>
                                    <ActivityCompleteToggle
                                        activityId={activity.id}
                                        completed={Boolean(
                                            activity.completedAt
                                        )}
                                    />
                                </WorkspaceTableCell>

                                {/* Activity */}
                                <WorkspaceTableCell>
                                    <div className="min-w-[200px]">
                                        <Link
                                            href={`/workspace/crm/activities/${activity.id}/edit`}
                                            className="group inline-flex items-center gap-2 text-xs font-semibold text-[var(--workspace-text)] transition-colors hover:text-[var(--workspace-primary)]"
                                        >
                                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[var(--workspace-primary-soft)] text-[var(--workspace-primary)]">
                                                <ActivityTypeIcon
                                                    type={activity.type}
                                                    className="h-3.5 w-3.5"
                                                />
                                            </span>

                                            <span className="truncate">
                                                {activity.title}
                                            </span>
                                        </Link>

                                        <p className="mt-1 pl-9 text-[10px] text-[var(--workspace-text-subtle)]">
                                            {formatActivityType(activity.type)}
                                        </p>
                                    </div>
                                </WorkspaceTableCell>

                                {/* Related To */}
                                <WorkspaceTableCell>
                                    <RelatedTo activity={activity} />
                                </WorkspaceTableCell>

                                {/* Due */}
                                <WorkspaceTableCell>
                                    <span className="whitespace-nowrap text-xs text-[var(--workspace-text-muted)]">
                                        {activity.dueAt
                                            ? formatDate(activity.dueAt)
                                            : "—"}
                                    </span>
                                </WorkspaceTableCell>

                                {/* Status */}
                                <WorkspaceTableCell>
                                    <ActivityStatusBadge
                                        dueAt={activity.dueAt}
                                        completedAt={activity.completedAt}
                                    />
                                </WorkspaceTableCell>

                                {/* Owner */}
                                <WorkspaceTableCell>
                                    <span className="text-xs text-[var(--workspace-text-muted)]">
                                        {activity.user?.name ||
                                            activity.user?.email}
                                    </span>
                                </WorkspaceTableCell>

                                {/* Actions */}
                                <WorkspaceTableCell>
                                    <div className="flex items-center gap-1">
                                        <Link
                                            href={`/workspace/crm/activities/${activity.id}/edit`}
                                            aria-label={`Edit ${activity.title}`}
                                            title="Edit activity"
                                            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--workspace-text-muted)] transition-colors hover:bg-[var(--workspace-background)] hover:text-[var(--workspace-primary)]"
                                        >
                                            <ExternalLink className="h-3.5 w-3.5" />
                                        </Link>

                                        <DeleteActivityButton
                                            activityId={activity.id}
                                            activityTitle={activity.title}
                                        />
                                    </div>
                                </WorkspaceTableCell>
                            </WorkspaceTableRow>
                        ))}
                    </WorkspaceTableBody>
                </WorkspaceTable>
            </div>

            {/* Mobile Stacked Cards */}
            <div className="space-y-3 md:hidden">
                {activities.map((activity) => (
                    <div
                        key={activity.id}
                        className="rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-4 shadow-sm transition-shadow hover:shadow-md"
                    >
                        {/* Card Header: Toggle, Title, Type & Status Badge */}
                        <div className="flex items-start justify-between gap-2">
                            <div className="flex items-start gap-2.5 min-w-0">
                                <div className="mt-0.5 shrink-0">
                                    <ActivityCompleteToggle
                                        activityId={activity.id}
                                        completed={Boolean(activity.completedAt)}
                                    />
                                </div>
                                <div className="min-w-0">
                                    <Link
                                        href={`/workspace/crm/activities/${activity.id}/edit`}
                                        className="group inline-flex items-center gap-1.5 min-w-0"
                                    >
                                        <ActivityTypeIcon
                                            type={activity.type}
                                            className="h-3.5 w-3.5 shrink-0 text-[var(--workspace-primary)]"
                                        />
                                        <span className="truncate text-sm font-semibold text-[var(--workspace-text)] group-hover:text-[var(--workspace-primary)]">
                                            {activity.title}
                                        </span>
                                    </Link>
                                    <p className="text-[11px] text-[var(--workspace-text-subtle)]">
                                        {formatActivityType(activity.type)}
                                    </p>
                                </div>
                            </div>

                            <ActivityStatusBadge
                                dueAt={activity.dueAt}
                                completedAt={activity.completedAt}
                            />
                        </div>

                        {/* Related entities */}
                        {(activity.contact || activity.company || activity.lead || activity.deal) && (
                            <div className="mt-3 rounded-lg bg-[var(--workspace-background)]/60 p-2.5">
                                <span className="block text-[10px] font-medium uppercase tracking-wider text-[var(--workspace-text-subtle)] mb-1.5">
                                    Related To
                                </span>
                                <RelatedTo activity={activity} />
                            </div>
                        )}

                        {/* Owner info if available */}
                        {activity.user && (
                            <div className="mt-2.5 flex items-center gap-1.5 text-xs text-[var(--workspace-text-muted)]">
                                <User className="h-3.5 w-3.5 shrink-0 text-[var(--workspace-text-subtle)]" />
                                <span className="text-[var(--workspace-text-subtle)]">Owner:</span>
                                <span className="truncate font-medium text-[var(--workspace-text)]">
                                    {activity.user.name || activity.user.email}
                                </span>
                            </div>
                        )}

                        {/* Card Footer: Due Date & Actions */}
                        <div className="mt-3 flex items-center justify-between border-t border-[var(--workspace-border)]/60 pt-2.5">
                            <div className="text-xs text-[var(--workspace-text-muted)]">
                                {activity.dueAt ? (
                                    <span>Due: <strong className="font-medium text-[var(--workspace-text)]">{formatDate(activity.dueAt)}</strong></span>
                                ) : (
                                    <span className="text-[var(--workspace-text-subtle)]">No due date</span>
                                )}
                            </div>

                            <div className="flex items-center gap-2">
                                <Link
                                    href={`/workspace/crm/activities/${activity.id}/edit`}
                                    aria-label={`Edit ${activity.title}`}
                                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--workspace-border)] bg-[var(--workspace-surface)] px-3 text-xs font-medium text-[var(--workspace-text)] transition-colors hover:bg-[var(--workspace-background)] hover:text-[var(--workspace-primary)]"
                                >
                                    <ExternalLink className="h-3.5 w-3.5" />
                                    <span>Edit</span>
                                </Link>

                                <DeleteActivityButton
                                    activityId={activity.id}
                                    activityTitle={activity.title}
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}