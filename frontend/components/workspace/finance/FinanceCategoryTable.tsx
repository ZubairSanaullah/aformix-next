"use client";

import Link from "next/link";
import { ExternalLink, MoreVertical, FolderTree, FilterX } from "lucide-react";

import type { FinanceCategory } from "@prisma/client";
import { WorkspaceEmptyState } from "@/components/workspace/ui";

interface FinanceCategoryTableProps {
    categories: FinanceCategory[];
    hasActiveFilters: boolean;
    onClearFilters: () => void;
}

export default function FinanceCategoryTable({
    categories,
    hasActiveFilters,
    onClearFilters,
}: FinanceCategoryTableProps) {
    if (categories.length === 0) {
        if (hasActiveFilters) {
            return (
                <WorkspaceEmptyState
                    icon={FilterX}
                    title="No categories match your filters"
                    description="Try adjusting or clearing your filters to see categories."
                    actionLabel="Clear filters"
                    onAction={onClearFilters}
                />
            );
        }

        return (
            <WorkspaceEmptyState
                icon={FolderTree}
                title="No categories yet"
                description="Create your first category to organize your financial transactions."
                actionLabel="New Category"
                actionHref="/workspace/finance/categories/new"
            />
        );
    }

    return (
        <div>
            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-[var(--workspace-border)]">
                            <th className="py-3 px-4 text-left font-semibold text-[var(--workspace-text)]">
                                Color
                            </th>
                            <th className="py-3 px-4 text-left font-semibold text-[var(--workspace-text)]">
                                Name
                            </th>
                            <th className="py-3 px-4 text-left font-semibold text-[var(--workspace-text)]">
                                Slug
                            </th>
                            <th className="py-3 px-4 text-left font-semibold text-[var(--workspace-text)]">
                                Type
                            </th>
                            <th className="py-3 px-4 text-center font-semibold text-[var(--workspace-text)]">
                                Sort Order
                            </th>
                            <th className="py-3 px-4 text-center font-semibold text-[var(--workspace-text)]">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.map((category) => (
                            <tr
                                key={category.id}
                                className="border-b border-[var(--workspace-border)] transition-colors hover:bg-[var(--workspace-card-background-hover)]"
                            >
                                <td className="py-3 px-4">
                                    <div
                                        className="h-6 w-6 rounded border border-[var(--workspace-border)]"
                                        style={{
                                            backgroundColor: category.color || "#000000",
                                        }}
                                        title={category.color ?? undefined}
                                    />
                                </td>
                                <td className="py-3 px-4">
                                    <Link
                                        href={`/workspace/finance/categories/${category.id}`}
                                        className="font-medium text-[var(--workspace-primary)] transition-colors hover:opacity-80"
                                    >
                                        {category.name}
                                    </Link>
                                </td>
                                <td className="py-3 px-4 text-[var(--workspace-text-muted)] font-mono text-xs">
                                    {category.slug}
                                </td>
                                <td className="py-3 px-4">
                                    <span
                                        className={`inline-flex items-center rounded-full px-2 py-1 text-[10px] font-medium ${
                                            category.type === "INCOME"
                                                ? "bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300"
                                                : category.type === "EXPENSE"
                                                  ? "bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-300"
                                                  : "bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300"
                                        }`}
                                    >
                                        {category.type}
                                    </span>
                                </td>
                                <td className="py-3 px-4 text-center text-[var(--workspace-text-muted)]">
                                    {category.sortOrder}
                                </td>
                                <td className="py-3 px-4 text-center">
                                    <Link
                                        href={`/workspace/finance/categories/${category.id}`}
                                        aria-label={`View category ${category.name}`}
                                        title="View category details"
                                        className="inline-flex items-center justify-center h-8 w-8 rounded-lg text-[var(--workspace-text-muted)] transition-colors hover:bg-[var(--workspace-card-background)] hover:text-[var(--workspace-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--workspace-primary)]"
                                    >
                                        <MoreVertical className="h-4 w-4" />
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile Stacked Cards */}
            <div className="space-y-3 md:hidden">
                {categories.map((category) => (
                    <div
                        key={category.id}
                        className="rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-4 shadow-sm transition-shadow hover:shadow-md"
                    >
                        {/* Card Header: Color Swatch + Category Name & Type Badge */}
                        <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2.5 min-w-0">
                                <div
                                    className="h-6 w-6 shrink-0 rounded border border-[var(--workspace-border)] shadow-sm"
                                    style={{
                                        backgroundColor: category.color || "#000000",
                                    }}
                                    title={category.color ?? undefined}
                                />
                                <Link
                                    href={`/workspace/finance/categories/${category.id}`}
                                    className="truncate text-sm font-semibold text-[var(--workspace-text)] transition-colors hover:text-[var(--workspace-primary)]"
                                >
                                    {category.name}
                                </Link>
                            </div>

                            <span
                                className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold shrink-0 ${
                                    category.type === "INCOME"
                                        ? "bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300"
                                        : category.type === "EXPENSE"
                                          ? "bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-300"
                                          : "bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300"
                                }`}
                            >
                                {category.type}
                            </span>
                        </div>

                        {/* Metadata Grid */}
                        <div className="mt-3 flex items-center justify-between rounded-lg bg-[var(--workspace-background)]/60 p-2.5 text-xs text-[var(--workspace-text-muted)]">
                            <div className="flex items-center gap-1.5 min-w-0">
                                <span className="text-[var(--workspace-text-subtle)]">Slug:</span>
                                <span className="truncate font-mono text-[11px] text-[var(--workspace-text)]">
                                    {category.slug}
                                </span>
                            </div>

                            <div className="shrink-0 text-[11px]">
                                <span className="text-[var(--workspace-text-subtle)]">Sort: </span>
                                <span className="font-medium text-[var(--workspace-text)]">
                                    {category.sortOrder}
                                </span>
                            </div>
                        </div>

                        {/* Card Footer: Action */}
                        <div className="mt-3 flex items-center justify-end border-t border-[var(--workspace-border)]/60 pt-2.5">
                            <Link
                                href={`/workspace/finance/categories/${category.id}`}
                                aria-label={`View category ${category.name}`}
                                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--workspace-border)] bg-[var(--workspace-surface)] px-3 text-xs font-medium text-[var(--workspace-text)] transition-colors hover:bg-[var(--workspace-background)] hover:text-[var(--workspace-primary)]"
                            >
                                <ExternalLink className="h-3.5 w-3.5" />
                                <span>View Details</span>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
