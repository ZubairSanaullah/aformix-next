import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { assertBlogWriterOrAdmin } from "@/lib/auth/authorization";

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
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
                    message: "Forbidden: You can only view revisions of your own posts.",
                },
                { status: 403 }
            );
        }

        const revisions = await prisma.postRevision.findMany({
            where: {
                postId: id,
            },
            include: {
                author: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        image: true,
                    },
                },
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        return NextResponse.json(revisions);
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { error: "Failed to fetch revisions." },
            { status: 500 }
        );
    }
}