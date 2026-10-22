import { NextResponse } from "next/server";

import { assertBlogWriterOrAdmin } from "@/lib/auth/authorization";
import { prisma } from "@/lib/prisma";

interface RouteContext {
    params: Promise<{
        id: string;
        revisionId: string;
    }>;
}

export async function GET(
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

            include: {
                author: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        image: true,
                    },
                },
                post: {
                    select: {
                        authorId: true,
                    },
                },
            },
        });

        if (!revision) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Revision not found.",
                },
                {
                    status: 404,
                }
            );
        }

        if (user.role !== "ADMIN" && revision.post.authorId !== user.id) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Forbidden: You do not have permission to access this resource.",
                },
                {
                    status: 403,
                }
            );
        }

        const { post, ...revisionData } = revision;

        return NextResponse.json({
            success: true,
            revision: revisionData,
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