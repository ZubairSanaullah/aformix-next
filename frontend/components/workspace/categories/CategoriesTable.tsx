import { Prisma } from "@prisma/client";
import { FolderTree } from "lucide-react";

import {
    WorkspaceEmptyState,
    WorkspaceTable,
    WorkspaceTableBody,
    WorkspaceTableCell,
    WorkspaceTableHead,
    WorkspaceTableHeader,
    WorkspaceTableRow,
} from "@/components/workspace/ui";
import CategoryActions from "./CategoryActions";

type CategoryWithCount = Prisma.CategoryGetPayload<{
    include: {
        _count: {
            select: {
                posts: true;
            };
        };
    };
}>;

interface CategoriesTableProps {
    categories: CategoryWithCount[];
}

export default function CategoriesTable({
    categories,
}: CategoriesTableProps) {
    if (categories.length === 0) {
        return (
            <WorkspaceEmptyState
                icon={FolderTree}
                title="No categories found"
                description="Create your first category to organize your blog posts."
                actionLabel="Create Category"
                actionHref="/workspace/categories/create"
            />
        );
    }

    return (
        <div>
            {/* Mobile Card List */}
            <div className="space-y-3 md:hidden">
                {categories.map((category) => (
                    <div
                        key={category.id}
                        className="rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-4 shadow-sm"
                    >
                        <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0 flex-1">
                                <h3 className="truncate text-sm font-semibold text-[var(--workspace-text)]">
                                    {category.name}
                                </h3>
                                <p className="mt-0.5 truncate text-xs font-mono text-[var(--workspace-text-subtle)]">
                                    {category.slug}
                                </p>
                            </div>

                            <span className="inline-flex items-center rounded-full bg-[var(--workspace-surface-elevated)] px-2.5 py-0.5 text-xs font-medium text-[var(--workspace-text-muted)]">
                                {category._count.posts}{" "}
                                {category._count.posts === 1 ? "post" : "posts"}
                            </span>
                        </div>

                        <div className="mt-3 flex items-center justify-end border-t border-[var(--workspace-border)] pt-3">
                            <CategoryActions category={category} />
                        </div>
                    </div>
                ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block">
                <WorkspaceTable>
                    <WorkspaceTableHeader>
                        <WorkspaceTableRow>
                            <WorkspaceTableHead>
                                Name
                            </WorkspaceTableHead>

                            <WorkspaceTableHead>
                                Slug
                            </WorkspaceTableHead>

                            <WorkspaceTableHead>
                                Posts
                            </WorkspaceTableHead>

                            <WorkspaceTableHead className="text-right">
                                Actions
                            </WorkspaceTableHead>
                        </WorkspaceTableRow>
                    </WorkspaceTableHeader>

                    <WorkspaceTableBody>
                        {categories.map((category) => (
                            <WorkspaceTableRow key={category.id}>
                                <WorkspaceTableCell className="font-medium text-[var(--workspace-text)]">
                                    {category.name}
                                </WorkspaceTableCell>

                                <WorkspaceTableCell className="font-mono text-[var(--workspace-text-muted)]">
                                    {category.slug}
                                </WorkspaceTableCell>

                                <WorkspaceTableCell className="text-[var(--workspace-text-muted)]">
                                    {category._count.posts}
                                </WorkspaceTableCell>

                                <WorkspaceTableCell className="text-right">
                                    <CategoryActions
                                        category={category}
                                    />
                                </WorkspaceTableCell>
                            </WorkspaceTableRow>
                        ))}
                    </WorkspaceTableBody>
                </WorkspaceTable>
            </div>
        </div>
    );
}