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
import CategoriesTable from "@/components/workspace/categories/CategoriesTable";

export default async function CategoriesPage() {
    try {
        await requireAdmin();
    } catch (error) {
        if (isAuthorizationError(error)) {
            if (error.status === 401) {
                redirect("/login");
            }
            return (
                <AccessRestricted
                    title="Categories"
                    description="Organize your blog posts into categories."
                    message="Only administrators can access Category management."
                />
            );
        }
        throw error;
    }

    const categories = await prisma.category.findMany({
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
                title="Categories"
                description="Organize your blog posts into categories."
                breadcrumbs={[
                    { label: "Workspace", href: "/workspace" },
                    { label: "Blog", href: "/workspace/blog" },
                    { label: "Categories" },
                ]}
                actions={
                    <WorkspacePageActions>
                        <Link href="/workspace/categories/create">
                            <WorkspaceButton variant="primary" size="md">
                                <Plus className="h-4 w-4" />
                                New Category
                            </WorkspaceButton>
                        </Link>
                    </WorkspacePageActions>
                }
            />

            <CategoriesTable categories={categories} />
        </div>
    );
}