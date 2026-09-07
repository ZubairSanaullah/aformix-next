import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { assertOwnerOrAdmin } from "@/lib/auth/authorization";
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
        const session = await auth();

        if (!session?.user?.id) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Unauthorized",
                },
                {
                    status: 401,
                }
            );
        }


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
                {
                    status: 404,
                }
            );
        }


        const { error } = await assertOwnerOrAdmin(
            post.authorId,
            session.user,
            NextResponse.json(
                {
                    success: false,
                    message: "Forbidden",
                },
                {
                    status: 403,
                }
            )
        );

        if (error) {
            return error;
        }


        const body = await request.json();


        const status =
            body.status;


        if (
            ![
                "DRAFT",
                "PUBLISHED",
                "ARCHIVED",
            ].includes(status)
        ) {
            return NextResponse.json(
                {
                    success: false,
                    message:
                        "Invalid status.",
                },
                {
                    status: 400,
                }
            );
        }


        const updatedPost =
            await prisma.post.update({
                where: {
                    id,
                },

                data: {
                    status,

                    publishedAt:
                        status === "PUBLISHED"
                            ? post.publishedAt ??
                            new Date()
                            : null,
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
                message:
                    "Something went wrong.",
            },
            {
                status: 500,
            }
        );
    }
}