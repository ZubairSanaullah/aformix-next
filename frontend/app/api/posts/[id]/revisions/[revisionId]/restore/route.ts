import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";

import { assertBlogWriterOrAdmin } from "@/lib/auth/authorization";
import { prisma } from "@/lib/prisma";

interface RouteContext {
    params: Promise<{
        id: string;
        revisionId: string;
    }>;
}

export async function PATCH(
    request: Request,
    { params }: RouteContext
) {
    try {
        const { user, error } = await assertBlogWriterOrAdmin();
        if (error) return error;

        const { id, revisionId } = await params;

        const revision = await prisma.postRevision.findFirst({
            where: {
                id: revisionId,
                postId: id,
            },
        });

        if (!revision) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Revision not found",
                },
                {
                    status: 404,
                }
            );
        }

        const post = await prisma.post.findUnique({
            where: {
                id,
            },
        });

        if (!post) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Post not found",
                },
                {
                    status: 404,
                }
            );
        }

        if (post.deletedAt) {
            return NextResponse.json(
                {
                    success: false,
                    message: "This post is in Trash and cannot have revisions restored.",
                },
                {
                    status: 410,
                }
            );
        }

        if (user.role !== "ADMIN") {
            if (post.authorId !== user.id) {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Forbidden: You cannot restore a revision of another user's post.",
                    },
                    {
                        status: 403,
                    }
                );
            }

            if (post.status === "PENDING_REVIEW") {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Cannot modify a post that is pending review.",
                    },
                    {
                        status: 403,
                    }
                );
            }

            if (post.status === "PUBLISHED") {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Cannot modify an already published post.",
                    },
                    {
                        status: 403,
                    }
                );
            }

            if (post.status === "ARCHIVED") {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Cannot modify an archived post.",
                    },
                    {
                        status: 403,
                    }
                );
            }
        }

        // Check for slug conflicts with other posts
        if (revision.slug !== post.slug) {
            const conflictingPost = await prisma.post.findFirst({
                where: {
                    slug: revision.slug,
                    NOT: {
                        id: post.id,
                    },
                },
            });

            if (conflictingPost) {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Conflict: Cannot restore revision because its slug is in use by another post.",
                    },
                    {
                        status: 409,
                    }
                );
            }
        }

        // Atomically create the pre-restore backup revision and update the post
        // Preserving the current post's workflow status for all callers (admins and writers)
        const [, restored] = await prisma.$transaction([
            prisma.postRevision.create({
                data: {
                    postId: post.id,
                    title: post.title,
                    slug: post.slug,
                    excerpt: post.excerpt,
                    content: post.content,
                    featuredImage: post.featuredImage,
                    status: post.status,
                    seoTitle: post.seoTitle,
                    seoDescription: post.seoDescription,
                    seoKeywords: post.seoKeywords,
                    readingTime: post.readingTime,
                    categoryId: post.categoryId,
                    authorId: post.authorId,
                },
            }),
            prisma.post.update({
                where: {
                    id,
                },
                data: {
                    title: revision.title,
                    slug: revision.slug,
                    excerpt: revision.excerpt,
                    content: revision.content,
                    featuredImage: revision.featuredImage,
                    status: post.status,
                    seoTitle: revision.seoTitle,
                    seoDescription: revision.seoDescription,
                    seoKeywords: revision.seoKeywords,
                    readingTime: revision.readingTime,
                    categoryId: revision.categoryId,
                },
            }),
        ]);

        return NextResponse.json({
            success: true,
            post: restored,
        });


    } catch (error) {
        console.error(error);

        // Handle unique constraint conflict (e.g. concurrent slug collision on historical restore)
        if (
            (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") ||
            (typeof error === "object" && error !== null && "code" in error && (error as { code: unknown }).code === "P2002")
        ) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Conflict: Cannot restore revision because its slug is in use by another post.",
                },
                {
                    status: 409,
                }
            );
        }

        return NextResponse.json(
            {
                success: false,
                message:
                    "Failed to restore revision",
            },
            {
                status: 500,
            }
        );
    }
}