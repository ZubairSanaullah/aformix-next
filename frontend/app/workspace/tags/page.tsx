import Link from "next/link";
import { redirect } from "next/navigation";
import { Plus } from "lucide-react";

import { prisma } from "@/lib/prisma";
import { requireAdmin, isAuthorizationError } from "@/lib/auth/authorization";
import {
    AccessRestricted,
    WorkspaceButton,
    WorkspacePageActions,
    WorkspacePageHeader,
} from "@/components/workspace/ui";
import TagsTable from "@/components/workspace/tags/TagsTable";

export default async function TagsPage() {
    try {
        await requireAdmin();
    } catch (error) {
        if (isAuthorizationError(error)) {
            if (error.status === 401) {
                redirect("/login");
            }
            return (
                <AccessRestricted
                    title="Tags"
                    description="Organize posts with reusable tags."
                    message="Only administrators can access Tag management."
                />
            );
        }
        throw error;
    }

    const tags = await prisma.tag.findMany({
        include: {
            _count: {
                select: {
                    posts: true,
                },
            },
        },
        orderBy: {
            createdAt: "desc",
        },
    });

    return (
        <div className="space-y-6">
            <WorkspacePageHeader
                title="Tags"
                description="Organize posts with reusable tags."
                breadcrumbs={[
                    { label: "Workspace", href: "/workspace" },
                    { label: "Blog", href: "/workspace/blog" },
                    { label: "Tags" },
                ]}
                actions={
                    <WorkspacePageActions>
                        <Link href="/workspace/tags/create">
                            <WorkspaceButton variant="primary" size="md">
                                <Plus className="h-4 w-4" />
                                Create Tag
                            </WorkspaceButton>
                        </Link>
                    </WorkspacePageActions>
                }
            />

            <TagsTable tags={tags} />
        </div>
    );
}