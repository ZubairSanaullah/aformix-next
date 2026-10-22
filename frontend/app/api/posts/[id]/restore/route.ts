import { NextResponse } from "next/server";
import { assertBlogWriterOrAdmin } from "@/lib/auth/authorization";
import { prisma } from "@/lib/prisma";

interface RouteContext {
    params: Promise<{
        id: string;
    }>;
}

export async function PATCH(
    request: Request,
    { params }: RouteContext
) {
    try {
        const { user, error } = await assertBlogWriterOrAdmin();
        if (error) return error;

        const { id } = await params;

        const post = await prisma.post.findUnique({
            where: {
                id,
            },
        });

        if (!post) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Post not found.",
                },
                { status: 404 }
            );
        }

        if (user.role !== "ADMIN" && post.authorId !== user.id) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Forbidden",
                },
                { status: 403 }
            );
        }

        if (!post.deletedAt) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Post is not in Trash.",
                },
                { status: 400 }
            );
        }

        const updatedPost = await prisma.post.update({
            where: {
                id,
            },
            data: {
                deletedAt: null,
            },
        });

        return NextResponse.json({
            success: true,
            post: updatedPost,
        });
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to restore post.",
            },
            {
                status: 500,
            }
        );
    }
}