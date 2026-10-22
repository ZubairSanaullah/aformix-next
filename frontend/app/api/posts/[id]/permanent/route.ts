import { NextResponse } from "next/server";
import { assertAdmin } from "@/lib/auth/authorization";
import { prisma } from "@/lib/prisma";

interface RouteContext {
    params: Promise<{
        id: string;
    }>;
}

export async function DELETE(
    request: Request,
    { params }: RouteContext
) {
    try {
        const { error } = await assertAdmin();
        if (error) return error;

        const { id } = await params;

        const post = await prisma.post.findFirst({
            where: {
                id,
                deletedAt: {
                    not: null,
                },
            },
        });

        if (!post) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Trashed post not found.",
                },
                { status: 404 }
            );
        }


        await prisma.post.delete({
            where: {
                id,
                deletedAt: {
                    not: null,
                },
            },
        });

        return NextResponse.json({
            success: true,
            message: "Post permanently deleted.",
        });
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to permanently delete post.",
            },
            {
                status: 500,
            }
        );
    }
}