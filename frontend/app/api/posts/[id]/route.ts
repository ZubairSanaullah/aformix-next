import { NextResponse } from "next/server";

import { assertBlogWriterOrAdmin } from "@/lib/auth/authorization";
import { prisma } from "@/lib/prisma";
import { postSchema } from "@/lib/validations/post";
import { generateSlug } from "@/lib/blog/slug";
import { calculateReadingTime } from "@/lib/blog/reading-time";

interface RouteContext {
    params: Promise<{
        id: string;
    }>;
}

export async function GET(
    request: Request,
    { params }: RouteContext
) {
    try {
        const { user, error: authError } = await assertBlogWriterOrAdmin();
        if (authError) return authError;

        const { id } = await params;

        const post = await prisma.post.findFirst({
            where: {
                id,
                deletedAt: null,
            },

            include: {
                category: true,

                tags: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            },
        });

        if (!post) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Post not found.",
                },
                {
                    status: 404,
                }
            );
        }

        if (user.role !== "ADMIN" && post.authorId !== user.id) {
            return NextResponse.json(
                {
                    success: false,
                    error: "You do not have permission to access this resource.",
                },
                {
                    status: 403,
                }
            );
        }

        return NextResponse.json({
            success: true,
            post,
        });
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong.",
            },
            {
                status: 500,
            }
        );
    }
}

export async function PATCH(
    request: Request,
    { params }: RouteContext
) {
    try {
        const { user, error: authError } = await assertBlogWriterOrAdmin();
        if (authError) return authError;

        const { id } = await params;

        const existingPost = await prisma.post.findUnique({
            where: { id },
        });

        if (!existingPost) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Post not found.",
                },
                { status: 404 }
            );
        }

        if (existingPost.deletedAt) {
            return NextResponse.json(
                {
                    success: false,
                    message: "This post is in Trash and cannot be edited.",
                },
                { status: 410 }
            );
        }

        if (user.role !== "ADMIN") {
            if (existingPost.authorId !== user.id) {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Forbidden",
                    },
                    {
                        status: 403,
                    }
                );
            }

            if (existingPost.status === "PENDING_REVIEW") {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Posts pending review cannot be edited. Please wait for an admin review decision.",
                    },
                    {
                        status: 403,
                    }
                );
            }

            if (existingPost.status === "PUBLISHED") {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Published posts cannot be modified directly by blog writers.",
                    },
                    {
                        status: 403,
                    }
                );
            }

            if (!["DRAFT", "CHANGES_REQUESTED", "REJECTED"].includes(existingPost.status)) {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Forbidden: Post in current status cannot be edited.",
                    },
                    {
                        status: 403,
                    }
                );
            }
        }

        const body = await request.json();

        const result = postSchema.safeParse(body);

        if (!result.success) {
            return NextResponse.json(
                {
                    success: false,
                    errors: result.error.flatten(),
                },
                { status: 400 }
            );
        }

        const data = result.data;

        const slug =
            data.title === existingPost.title
                ? existingPost.slug
                : generateSlug(data.title);

        if (slug !== existingPost.slug) {
            const duplicate = await prisma.post.findFirst({
                where: {
                    slug,
                    NOT: {
                        id,
                    },
                },
            });

            if (duplicate) {
                return NextResponse.json(
                    {
                        success: false,
                        message: "A post with this title already exists.",
                    },
                    { status: 409 }
                );
            }
        }

        const readingTime = calculateReadingTime(data.content);

        const [, post] = await prisma.$transaction([
            prisma.postRevision.create({
                data: {
                    postId: existingPost.id,

                    title: existingPost.title,
                    slug: existingPost.slug,
                    excerpt: existingPost.excerpt,
                    content: existingPost.content,

                    featuredImage: existingPost.featuredImage,

                    status: existingPost.status,

                    seoTitle: existingPost.seoTitle,
                    seoDescription: existingPost.seoDescription,
                    seoKeywords: existingPost.seoKeywords,

                    readingTime: existingPost.readingTime,

                    categoryId: existingPost.categoryId,
                    authorId: existingPost.authorId,
                },
            }),

            prisma.post.update({
                where: {
                    id,
                },

                data: {
                    title: data.title,

                    slug,

                    excerpt: data.excerpt,

                    content: data.content,

                    featuredImage:
                        data.featuredImage || null,

                    seoTitle:
                        data.seoTitle || null,

                    seoDescription:
                        data.seoDescription || null,

                    readingTime,

                    category: {
                        connect: {
                            id: data.categoryId,
                        },
                    },

                    tags: {
                        set: [],

                        connect: data.tagIds.map(
                            (tagId) => ({
                                id: tagId,
                            })
                        ),
                    },
                },

                include: {
                    category: true,
                    tags: true,
                },
            }),
        ]);

        return NextResponse.json({
            success: true,
            post,
        });
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong.",
            },
            { status: 500 }
        );
    }
}

export async function DELETE(
    request: Request,
    { params }: RouteContext
) {
    try {
        const { user, error: authError } = await assertBlogWriterOrAdmin();
        if (authError) return authError;

        const { id } = await params;

        const existingPost = await prisma.post.findUnique({
            where: {
                id,
            },
        });

        if (!existingPost) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Post not found.",
                },
                {
                    status: 404,
                }
            );
        }

        if (user.role !== "ADMIN" && existingPost.authorId !== user.id) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Forbidden",
                },
                {
                    status: 403,
                }
            );
        }

        if (existingPost.deletedAt) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Post is already in Trash.",
                },
                { status: 400 }
            );
        }

        if (user.role !== "ADMIN") {
            if (existingPost.status === "PUBLISHED" || existingPost.status === "PENDING_REVIEW") {
                return NextResponse.json(
                    {
                        success: false,
                        message: `Forbidden: Cannot delete a post that is ${existingPost.status === "PUBLISHED" ? "published" : "pending review"}.`,
                    },
                    { status: 403 }
                );
            }
        }

        await prisma.post.update({
            where: {
                id,
            },
            data: {
                deletedAt: new Date(),
            },
        });

        return NextResponse.json({
            success: true,
            message: "Post moved to Trash.",
        });
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong.",
            },
            { status: 500 }
        );
    }
}