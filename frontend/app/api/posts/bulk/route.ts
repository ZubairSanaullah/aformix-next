import { NextResponse } from "next/server";
import { assertAdmin } from "@/lib/auth/authorization";
import { prisma } from "@/lib/prisma";
import { PostStatus } from "@prisma/client";

export async function POST(request: Request) {
    try {
        const { user, error } = await assertAdmin();
        if (error) return error;

        const { ids, action } = await request.json();

        if (!Array.isArray(ids) || ids.length === 0) {
            return NextResponse.json(
                {
                    success: false,
                    message: "No posts selected.",
                },
                { status: 400 }
            );
        }

        let affectedCount = 0;

        switch (action) {
            case "publish": {
                const result = await prisma.post.updateMany({
                    where: {
                        id: {
                            in: ids,
                        },
                        deletedAt: null,
                        status: PostStatus.PENDING_REVIEW,
                    },
                    data: {
                        status: PostStatus.PUBLISHED,
                        publishedAt: new Date(),
                        reviewedAt: new Date(),
                        reviewerId: user.id,
                        rejectionReason: null,
                    },
                });
                affectedCount = result.count;
                break;
            }

            case "archive": {
                const result = await prisma.post.updateMany({
                    where: {
                        id: {
                            in: ids,
                        },
                        deletedAt: null,
                    },
                    data: {
                        status: PostStatus.ARCHIVED,
                    },
                });
                affectedCount = result.count;
                break;
            }

            case "delete": {
                const result = await prisma.post.updateMany({
                    where: {
                        id: {
                            in: ids,
                        },
                        deletedAt: null,
                    },
                    data: {
                        deletedAt: new Date(),
                    },
                });
                affectedCount = result.count;
                break;
            }

            case "restore": {
                const result = await prisma.post.updateMany({
                    where: {
                        id: {
                            in: ids,
                        },
                        deletedAt: {
                            not: null,
                        },
                    },
                    data: {
                        deletedAt: null,
                    },
                });
                affectedCount = result.count;
                break;
            }

            case "permanentDelete": {
                const result = await prisma.post.deleteMany({
                    where: {
                        id: {
                            in: ids,
                        },
                        deletedAt: {
                            not: null,
                        },
                    },
                });
                affectedCount = result.count;
                break;
            }

            default:
                return NextResponse.json(
                    {
                        success: false,
                        message: "Invalid action.",
                    },
                    { status: 400 }
                );
        }

        return NextResponse.json({
            success: true,
            message: `Bulk action completed successfully. Processed ${affectedCount} post(s).`,
            count: affectedCount,
        });
    } catch (error) {
        console.error("[POST_BULK]", error);

        return NextResponse.json(
            {
                success: false,
                message: "Bulk action failed.",
            },
            { status: 500 }
        );
    }
}