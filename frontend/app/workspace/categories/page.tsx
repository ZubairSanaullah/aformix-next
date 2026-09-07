import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin, isAuthorizationError } from "@/lib/auth/authorization";
import { AccessRestricted } from "@/components/workspace/ui";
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
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">
                        Categories
                    </h1>

                    <p className="mt-2 text-muted-foreground">
                        Organize your blog posts into categories.
                    </p>
                </div>

                <Link
                    href="/workspace/categories/create"
                    className="inline-flex items-center rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
                >
                    New Category
                </Link>
            </div>

            <CategoriesTable categories={categories} />
        </div>
    );
}