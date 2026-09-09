import { Prisma } from "@prisma/client";
import { Tag } from "lucide-react";

import { WorkspaceEmptyState } from "@/components/workspace/ui";
import TagActions from "./TagActions";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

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
            <div className="hidden md:block rounded-xl border bg-card">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Slug</TableHead>
                            <TableHead>Posts</TableHead>
                            <TableHead className="text-right">
                                Actions
                            </TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {tags.map((tag) => (
                            <TableRow key={tag.id}>
                                <TableCell className="font-medium">
                                    {tag.name}
                                </TableCell>

                                <TableCell className="text-muted-foreground">
                                    {tag.slug}
                                </TableCell>

                                <TableCell>
                                    {tag._count.posts}
                                </TableCell>

                                <TableCell className="text-right">
                                    <TagActions tag={tag} />
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}