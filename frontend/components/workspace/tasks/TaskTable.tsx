"use client";

import Link from "next/link";
import {
    ArrowUpRight,
    Building2,
    CalendarDays,
    CheckCircle2,
    CheckSquare,
    Circle,
    Clock3,
    UserRound,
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
import { formatDate as formatSharedDate } from "@/utils/format-date";

import TaskActions from "@/components/workspace/tasks/TaskActions";
import TaskStatusBadge from "@/components/workspace/tasks/TaskStatusBadge";

type TaskStatus =
    | "TODO"
    | "IN_PROGRESS"
    | "COMPLETED"
    | "CANCELLED";

type TaskPriority =
    | "LOW"
    | "MEDIUM"
    | "HIGH"
    | "URGENT";

interface TaskContact {
    id: string;
    firstName: string;
    lastName: string | null;
    email: string | null;
}

interface TaskCompany {
    id: string;
    name: string;
}

interface TaskLead {
    id: string;
    title: string;
}

interface TaskDeal {
    id: string;
    title: string;
}

interface TaskOwner {
    id: string;
    name: string | null;
    email: string;
}

export interface WorkspaceTask {
    id: string;
    title: string;
    description: string | null;
    status: TaskStatus;
    priority: TaskPriority;
    dueAt: Date | string | null;
    completedAt: Date | string | null;
    ownerId: string;
    contactId: string | null;
    companyId: string | null;
    leadId: string | null;
    dealId: string | null;
    createdAt: Date | string;
    updatedAt: Date | string;

    owner: TaskOwner;
    contact: TaskContact | null;
    company: TaskCompany | null;
    lead: TaskLead | null;
    deal: TaskDeal | null;
}

interface TaskTableProps {
    tasks: WorkspaceTask[];
}

function formatDate(date: Date | string | null) {
    if (!date) {
        return "No due date";
    }

    return formatSharedDate(date);
}

function isOverdue(
    date: Date | string | null,
    status: TaskStatus
) {
    if (!date) return false;

    if (
        status === "COMPLETED" ||
        status === "CANCELLED"
    ) {
        return false;
    }

    const dueDate = new Date(date);

    if (Number.isNaN(dueDate.getTime())) {
        return false;
    }

    const today = new Date();

    today.setHours(23, 59, 59, 999);

    return dueDate < today;
}

function formatPriority(priority: TaskPriority) {
    const labels: Record<TaskPriority, string> = {
        LOW: "Low",
        MEDIUM: "Medium",
        HIGH: "High",
        URGENT: "Urgent",
    };

    return labels[priority];
}

function getPriorityClasses(
    priority: TaskPriority
) {
    switch (priority) {
        case "LOW":
            return "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300";

        case "MEDIUM":
            return "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900/50 dark:bg-blue-950/40 dark:text-blue-300";

        case "HIGH":
            return "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-300";

        case "URGENT":
            return "border-red-200 bg-red-50 text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300";

        default:
            return "border-[var(--workspace-border)] bg-[var(--workspace-background)] text-[var(--workspace-text-muted)]";
    }
}

function getTaskIcon(status: TaskStatus) {
    switch (status) {
        case "COMPLETED":
            return CheckCircle2;

        case "IN_PROGRESS":
            return Clock3;

        default:
            return Circle;
    }
}

export default function TaskTable({
    tasks,
}: TaskTableProps) {
    if (!tasks.length) {
        return (
            <WorkspaceEmptyState
                icon={CheckSquare}
                title="No tasks found"
                description="No tasks match your current filters. Create a task or adjust your search criteria."
                actionLabel="Create Task"
                actionHref="/workspace/tasks/create"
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
                                Task
                            </WorkspaceTableHead>

                            <WorkspaceTableHead>
                                Priority
                            </WorkspaceTableHead>

                            <WorkspaceTableHead>
                                Status
                            </WorkspaceTableHead>

                            <WorkspaceTableHead>
                                Due date
                            </WorkspaceTableHead>

                            <WorkspaceTableHead>
                                Contact
                            </WorkspaceTableHead>

                            <WorkspaceTableHead>
                                Company
                            </WorkspaceTableHead>

                            <WorkspaceTableHead>
                                Owner
                            </WorkspaceTableHead>

                            <WorkspaceTableHead className="text-right">
                                Actions
                            </WorkspaceTableHead>
                        </WorkspaceTableRow>
                    </WorkspaceTableHeader>

                    <WorkspaceTableBody>
                        {tasks.map((task) => {
                            const overdue = isOverdue(
                                task.dueAt,
                                task.status
                            );

                            const TaskIcon =
                                getTaskIcon(task.status);

                            return (
                                <WorkspaceTableRow
                                    key={task.id}
                                >
                                    {/* Task */}
                                    <WorkspaceTableCell>
                                        <div className="min-w-[240px]">
                                            <Link
                                                href={`/workspace/tasks/${task.id}`}
                                                className="group flex items-start gap-2.5"
                                            >
                                                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[var(--workspace-primary-soft)] text-[var(--workspace-primary)]">
                                                    <TaskIcon className="h-3.5 w-3.5" />
                                                </span>

                                                <span className="min-w-0">
                                                    <span className="block truncate text-xs font-semibold text-[var(--workspace-text)] transition-colors group-hover:text-[var(--workspace-primary)]">
                                                        {task.title}
                                                    </span>

                                                    {task.description && (
                                                        <span className="mt-1 block line-clamp-1 text-[10px] leading-4 text-[var(--workspace-text-subtle)]">
                                                            {
                                                                task.description
                                                            }
                                                        </span>
                                                    )}
                                                </span>
                                            </Link>
                                        </div>
                                    </WorkspaceTableCell>

                                    {/* Priority */}
                                    <WorkspaceTableCell>
                                        <span
                                            className={`inline-flex items-center rounded-full border px-2 py-1 text-[10px] font-medium ${getPriorityClasses(
                                                task.priority
                                            )}`}
                                        >
                                            {formatPriority(
                                                task.priority
                                            )}
                                        </span>
                                    </WorkspaceTableCell>

                                    {/* Status */}
                                    <WorkspaceTableCell>
                                        <TaskStatusBadge
                                            status={task.status}
                                        />
                                    </WorkspaceTableCell>

                                    {/* Due Date */}
                                    <WorkspaceTableCell>
                                        <div
                                            className={`flex min-w-[120px] items-center gap-1.5 text-xs ${overdue
                                                    ? "font-medium text-red-600"
                                                    : "text-[var(--workspace-text-muted)]"
                                                }`}
                                        >
                                            <CalendarDays className="h-3.5 w-3.5 shrink-0" />

                                            <span>
                                                {overdue
                                                    ? `Overdue · ${formatDate(
                                                        task.dueAt
                                                    )}`
                                                    : formatDate(
                                                        task.dueAt
                                                    )}
                                            </span>
                                        </div>
                                    </WorkspaceTableCell>

                                    {/* Contact */}
                                    <WorkspaceTableCell>
                                        {task.contact ? (
                                            <Link
                                                href={`/workspace/crm/contacts/${task.contact.id}`}
                                                className="group flex min-w-[150px] items-center gap-1.5 text-xs text-[var(--workspace-text-muted)] transition-colors hover:text-[var(--workspace-primary)]"
                                            >
                                                <UserRound className="h-3.5 w-3.5 shrink-0" />

                                                <span className="truncate">
                                                    {[
                                                        task.contact
                                                            .firstName,
                                                        task.contact
                                                            .lastName,
                                                    ]
                                                        .filter(
                                                            Boolean
                                                        )
                                                        .join(
                                                            " "
                                                        )}
                                                </span>
                                            </Link>
                                        ) : (
                                            <span className="text-xs text-[var(--workspace-text-subtle)]">
                                                —
                                            </span>
                                        )}
                                    </WorkspaceTableCell>

                                    {/* Company */}
                                    <WorkspaceTableCell>
                                        {task.company ? (
                                            <Link
                                                href={`/workspace/crm/companies/${task.company.id}`}
                                                className="min-w-[140px] truncate text-xs text-[var(--workspace-text-muted)] transition-colors hover:text-[var(--workspace-primary)]"
                                            >
                                                {
                                                    task.company
                                                        .name
                                                }
                                            </Link>
                                        ) : (
                                            <span className="text-xs text-[var(--workspace-text-subtle)]">
                                                —
                                            </span>
                                        )}
                                    </WorkspaceTableCell>

                                    {/* Owner */}
                                    <WorkspaceTableCell>
                                        <span className="block min-w-[120px] truncate text-xs text-[var(--workspace-text-muted)]">
                                            {task.owner?.name ||
                                                task.owner?.email ||
                                                "Unknown"}
                                        </span>
                                    </WorkspaceTableCell>

                                    {/* Actions */}
                                    <WorkspaceTableCell className="text-right">
                                        <div className="flex items-center justify-end gap-1">
                                            <Link
                                                href={`/workspace/tasks/${task.id}`}
                                                aria-label={`View ${task.title}`}
                                                title="View task"
                                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--workspace-text-muted)] transition-colors hover:bg-[var(--workspace-background)] hover:text-[var(--workspace-primary)]"
                                            >
                                                <ArrowUpRight className="h-3.5 w-3.5" />
                                            </Link>

                                            <TaskActions
                                                taskId={task.id}
                                                taskTitle={task.title}
                                            />
                                        </div>
                                    </WorkspaceTableCell>
                                </WorkspaceTableRow>
                            );
                        })}
                    </WorkspaceTableBody>
                </WorkspaceTable>
            </div>

            {/* Mobile Stacked Card View */}
            <div className="space-y-3 md:hidden">
                {tasks.map((task) => {
                    const overdue = isOverdue(
                        task.dueAt,
                        task.status
                    );

                    const TaskIcon =
                        getTaskIcon(task.status);

                    const contactName = task.contact
                        ? [
                              task.contact.firstName,
                              task.contact.lastName,
                          ]
                              .filter(Boolean)
                              .join(" ")
                        : null;

                    return (
                        <div
                            key={task.id}
                            className="rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-3.5 shadow-sm transition-colors"
                        >
                            {/* Card Header: Icon + Title + Priority & Status */}
                            <div className="flex items-start gap-2.5">
                                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[var(--workspace-primary-soft)] text-[var(--workspace-primary)]">
                                    <TaskIcon className="h-3.5 w-3.5" />
                                </span>

                                <div className="min-w-0 flex-1">
                                    <Link
                                        href={`/workspace/tasks/${task.id}`}
                                        className="block truncate text-sm font-semibold text-[var(--workspace-text)] transition-colors hover:text-[var(--workspace-primary)]"
                                    >
                                        {task.title}
                                    </Link>

                                    {task.description && (
                                        <p className="mt-0.5 line-clamp-1 text-xs text-[var(--workspace-text-muted)]">
                                            {task.description}
                                        </p>
                                    )}
                                </div>

                                <div className="flex shrink-0 items-center gap-1.5">
                                    <span
                                        className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${getPriorityClasses(
                                            task.priority
                                        )}`}
                                    >
                                        {formatPriority(task.priority)}
                                    </span>
                                    <TaskStatusBadge status={task.status} />
                                </div>
                            </div>

                            {/* Metadata Details */}
                            <div className="mt-2.5 grid grid-cols-2 gap-2 border-t border-[var(--workspace-border)]/60 pt-2 text-[11px] text-[var(--workspace-text-muted)]">
                                <div>
                                    <span className="block text-[10px] uppercase tracking-wider text-[var(--workspace-text-subtle)]">
                                        Due Date
                                    </span>
                                    <span
                                        className={`mt-0.5 flex items-center gap-1 font-medium ${
                                            overdue
                                                ? "text-red-600"
                                                : "text-[var(--workspace-text)]"
                                        }`}
                                    >
                                        <CalendarDays className="h-3 w-3 shrink-0" />
                                        <span className="truncate">
                                            {overdue
                                                ? `Overdue (${formatDate(
                                                      task.dueAt
                                                  )})`
                                                : formatDate(task.dueAt)}
                                        </span>
                                    </span>
                                </div>
                                <div className="min-w-0">
                                    <span className="block text-[10px] uppercase tracking-wider text-[var(--workspace-text-subtle)]">
                                        Owner
                                    </span>
                                    <span className="mt-0.5 block truncate font-medium text-[var(--workspace-text)]">
                                        {task.owner?.name ||
                                            task.owner?.email ||
                                            "Unknown"}
                                    </span>
                                </div>
                            </div>

                            {/* CRM Relations (Contact & Company) */}
                            {(contactName || task.company) && (
                                <div className="mt-2 space-y-1.5 border-t border-[var(--workspace-border)]/60 pt-2 text-xs">
                                    {contactName && (
                                        <div className="flex items-center gap-2">
                                            <UserRound className="h-3.5 w-3.5 shrink-0 text-[var(--workspace-text-subtle)]" />
                                            <Link
                                                href={`/workspace/crm/contacts/${task.contact!.id}`}
                                                className="truncate font-medium text-[var(--workspace-text-muted)] transition-colors hover:text-[var(--workspace-primary)]"
                                            >
                                                {contactName}
                                            </Link>
                                        </div>
                                    )}
                                    {task.company && (
                                        <div className="flex items-center gap-2">
                                            <Building2 className="h-3.5 w-3.5 shrink-0 text-[var(--workspace-text-subtle)]" />
                                            <Link
                                                href={`/workspace/crm/companies/${task.company.id}`}
                                                className="truncate font-medium text-[var(--workspace-text-muted)] transition-colors hover:text-[var(--workspace-primary)]"
                                            >
                                                {task.company.name}
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Card Footer: Actions */}
                            <div className="mt-3 flex items-center justify-end gap-2 border-t border-[var(--workspace-border)]/60 pt-2.5">
                                <Link
                                    href={`/workspace/tasks/${task.id}`}
                                    aria-label={`View ${task.title}`}
                                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--workspace-border)] bg-[var(--workspace-surface)] px-2.5 text-xs font-medium text-[var(--workspace-text)] transition-colors hover:bg-[var(--workspace-background)] hover:text-[var(--workspace-primary)]"
                                >
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                    <span>View</span>
                                </Link>

                                <TaskActions
                                    taskId={task.id}
                                    taskTitle={task.title}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
