import { Prisma } from "@prisma/client";
import { Tag } from "lucide-react";

import {
    WorkspaceEmptyState,
    WorkspaceTable,
    WorkspaceTableBody,
    WorkspaceTableCell,
    WorkspaceTableHead,
    WorkspaceTableHeader,
    WorkspaceTableRow,
} from "@/components/workspace/ui";
import TagActions from "./TagActions";

type TagWithCount = Prisma.TagGetPayload<{
    include: {
        _count: {
            select: {
                posts: true;
            };
        };
    };
}>;

interface TagsTableProps {
    tags: TagWithCount[];
}

export default function TagsTable({
    tags,
}: TagsTableProps) {
    if (tags.length === 0) {
        return (
            <WorkspaceEmptyState
                icon={Tag}
                title="No tags found"
                description="Create your first tag to organize your blog posts."
                actionLabel="Create Tag"
                actionHref="/workspace/tags/create"
            />
        );
    }

    return (
        <div>
            {/* Mobile Card List */}
            <div className="space-y-3 md:hidden">
                {tags.map((tag) => (
                    <div
                        key={tag.id}
                        className="rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-4 shadow-sm"
                    >
                        <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0 flex-1">
                                <h3 className="truncate text-sm font-semibold text-[var(--workspace-text)]">
                                    {tag.name}
                                </h3>
                                <p className="mt-0.5 truncate text-xs font-mono text-[var(--workspace-text-subtle)]">
                                    {tag.slug}
                                </p>
                            </div>

                            <span className="inline-flex items-center rounded-full bg-[var(--workspace-surface-elevated)] px-2.5 py-0.5 text-xs font-medium text-[var(--workspace-text-muted)]">
                                {tag._count.posts}{" "}
                                {tag._count.posts === 1 ? "post" : "posts"}
                            </span>
                        </div>

                        <div className="mt-3 flex items-center justify-end border-t border-[var(--workspace-border)] pt-3">
                            <TagActions tag={tag} />
                        </div>
                    </div>
                ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block">
                <WorkspaceTable>
                    <WorkspaceTableHeader>
                        <WorkspaceTableRow>
                            <WorkspaceTableHead>Name</WorkspaceTableHead>
                            <WorkspaceTableHead>Slug</WorkspaceTableHead>
                            <WorkspaceTableHead>Posts</WorkspaceTableHead>
                            <WorkspaceTableHead className="text-right">
                                Actions
                            </WorkspaceTableHead>
                        </WorkspaceTableRow>
                    </WorkspaceTableHeader>

                    <WorkspaceTableBody>
                        {tags.map((tag) => (
                            <WorkspaceTableRow key={tag.id}>
                                <WorkspaceTableCell className="font-medium text-[var(--workspace-text)]">
                                    {tag.name}
                                </WorkspaceTableCell>

                                <WorkspaceTableCell className="font-mono text-[var(--workspace-text-muted)]">
                                    {tag.slug}
                                </WorkspaceTableCell>

                                <WorkspaceTableCell className="text-[var(--workspace-text-muted)]">
                                    {tag._count.posts}
                                </WorkspaceTableCell>

                                <WorkspaceTableCell className="text-right">
                                    <TagActions tag={tag} />
                                </WorkspaceTableCell>
                            </WorkspaceTableRow>
                        ))}
                    </WorkspaceTableBody>
                </WorkspaceTable>
            </div>
        </div>
    );
}