import { NextResponse } from "next/server";

import { assertBlogWriterOrAdmin } from "@/lib/auth/authorization";
import { prisma } from "@/lib/prisma";
import { persistBlogSubmissionEvent, processNotificationOutbox } from "@/lib/services/domain-events";


interface RouteContext {
    params: Promise<{
        id: string;
    }>;
}

const ALL_VALID_STATUSES = [
    "DRAFT",
    "PENDING_REVIEW",
    "CHANGES_REQUESTED",
    "REJECTED",
    "PUBLISHED",
    "ARCHIVED",
] as const;

export async function PATCH(
    request: Request,
    { params }: RouteContext
) {
    try {
        const { user, error: authError } = await assertBlogWriterOrAdmin();
        if (authError) return authError;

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

        // Block status changes on soft-deleted posts
        if (post.deletedAt) {
            return NextResponse.json(
                {
                    success: false,
                    message: "This post is in Trash and cannot have its status updated.",
                },
                {
                    status: 410,
                }
            );
        }

        // Ownership enforcement for non-admin
        if (user.role !== "ADMIN" && post.authorId !== user.id) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Forbidden: You cannot change status of another author's post.",
                },
                {
                    status: 403,
                }
            );
        }

        const body = await request.json();
        const targetStatus = body.status;
        const reason = typeof body.reason === "string" ? body.reason.trim() : "";

        if (!ALL_VALID_STATUSES.includes(targetStatus)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid status.",
                },
                {
                    status: 400,
                }
            );
        }

        let updateData: any = null;

        // 1. Non-admin Blog Writer Permissions:
        if (user.role !== "ADMIN") {
            // Writers are strictly forbidden from directly publishing, archiving, or setting review decisions
            if (targetStatus !== "PENDING_REVIEW") {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Forbidden: Blog writers cannot publish, archive, or set review decisions directly.",
                    },
                    {
                        status: 403,
                    }
                );
            }

            // Writer submits for review (PENDING_REVIEW):
            // Only drafts, rejected posts, or posts with requested changes can be submitted
            if (!["DRAFT", "CHANGES_REQUESTED", "REJECTED"].includes(post.status)) {
                if (post.status === "PENDING_REVIEW") {
                    return NextResponse.json(
                        {
                            success: false,
                            message: "Post is already pending review.",
                        },
                        {
                            status: 400,
                        }
                    );
                }

                return NextResponse.json(
                    {
                        success: false,
                        message: `Cannot submit a post for review from status ${post.status}.`,
                    },
                    {
                        status: 400,
                    }
                );
            }

            updateData = {
                status: "PENDING_REVIEW",
                submittedAt: new Date(),
                reviewedAt: null,
                reviewerId: null,
                rejectionReason: null,
            };
        } else {
            // 2. Admin Permissions: Strict Lifecycle Transitions
            if (targetStatus === "PENDING_REVIEW") {
                if (!["DRAFT", "CHANGES_REQUESTED", "REJECTED"].includes(post.status)) {
                    if (post.status === "PENDING_REVIEW") {
                        return NextResponse.json(
                            {
                                success: false,
                                message: "Post is already pending review.",
                            },
                            {
                                status: 400,
                            }
                        );
                    }

                    return NextResponse.json(
                        {
                            success: false,
                            message: `Cannot submit a post for review from status ${post.status}.`,
                        },
                        {
                            status: 400,
                        }
                    );
                }

                updateData = {
                    status: "PENDING_REVIEW",
                    submittedAt: new Date(),
                    reviewedAt: null,
                    reviewerId: null,
                    rejectionReason: null,
                };
            } else if (targetStatus === "CHANGES_REQUESTED" || targetStatus === "REJECTED") {
                if (post.status !== "PENDING_REVIEW") {
                    return NextResponse.json(
                        {
                            success: false,
                            message: `Cannot ${targetStatus === "REJECTED" ? "reject" : "request changes for"} a post from status ${post.status}. Only posts pending review can be reviewed.`,
                        },
                        {
                            status: 400,
                        }
                    );
                }

                if (!reason || reason.length < 5) {
                    return NextResponse.json(
                        {
                            success: false,
                            message: `A meaningful reason (at least 5 characters) is required when ${targetStatus === "REJECTED" ? "rejecting a post" : "requesting changes"}.`,
                        },
                        {
                            status: 400,
                        }
                    );
                }

                updateData = {
                    status: targetStatus,
                    reviewedAt: new Date(),
                    reviewerId: user.id,
                    rejectionReason: reason,
                };
            } else if (targetStatus === "PUBLISHED") {
                if (post.status !== "PENDING_REVIEW") {
                    return NextResponse.json(
                        {
                            success: false,
                            message: `Cannot publish a post from status ${post.status}. Only posts pending review can be published.`,
                        },
                        {
                            status: 400,
                        }
                    );
                }

                updateData = {
                    status: "PUBLISHED",
                    publishedAt: post.publishedAt ?? new Date(),
                    reviewedAt: new Date(),
                    reviewerId: user.id,
                    rejectionReason: null,
                };
            } else if (targetStatus === "ARCHIVED") {
                if (post.status !== "PUBLISHED") {
                    return NextResponse.json(
                        {
                            success: false,
                            message: `Cannot archive a post from status ${post.status}. Only published posts can be archived.`,
                        },
                        {
                            status: 400,
                        }
                    );
                }

                updateData = {
                    status: "ARCHIVED",
                };
            } else if (targetStatus === "DRAFT") {
                // Admin can restore an archived post to draft
                if (post.status !== "ARCHIVED") {
                    return NextResponse.json(
                        {
                            success: false,
                            message: `Cannot reset post to draft from status ${post.status}. Only archived posts can be restored to draft.`,
                        },
                        {
                            status: 400,
                        }
                    );
                }

                updateData = {
                    status: "DRAFT",
                    publishedAt: null,
                    reviewedAt: null,
                    reviewerId: null,
                    submittedAt: null,
                    rejectionReason: null,
                };
            } else {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Unhandled status transition.",
                    },
                    {
                        status: 400,
                    }
                );
            }
        }

        let updatedPost: any = null;

        if (targetStatus === "PENDING_REVIEW") {
            const submissionTimestamp = updateData.submittedAt ?? new Date();
            const eventId = `blog_sub_${id}_${submissionTimestamp.getTime()}`;

            const runTx = async (tx: any) => {
                // Guarded conditional update preventing TOCTOU races
                const updateResult = await tx.post.updateMany({
                    where: {
                        id,
                        status: post.status,
                        deletedAt: null,
                    },
                    data: updateData,
                });

                if (updateResult.count === 0) {
                    return { conflict: true, post: null };
                }

                const postRecord = await tx.post.findUnique({
                    where: { id },
                });

                if (!postRecord) {
                    return { conflict: true, post: null };
                }

                // Atomically persist in-app notifications and email outbox delivery records
                await persistBlogSubmissionEvent(tx, {
                    id: postRecord.id,
                    eventId,
                    title: postRecord.title,
                    slug: postRecord.slug,
                    authorId: postRecord.authorId,
                    authorName: user.name || "Aformix Writer",
                    submittedAt: submissionTimestamp,
                });

                return { conflict: false, post: postRecord };
            };

            const txResult = typeof prisma.$transaction === "function"
                ? await prisma.$transaction(runTx)
                : await runTx(prisma);

            if (txResult.conflict || !txResult.post) {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Conflict: The post was concurrently modified or removed.",
                    },
                    { status: 409 }
                );
            }

            updatedPost = txResult.post;

            // Trigger asynchronous outbox processing in background without blocking response
            processNotificationOutbox({ batchSize: 5 }).catch((outboxErr) => {
                console.error("[OUTBOX_TRIGGER_ASYNC_ERROR]", outboxErr);
            });
        } else {
            // Guarded conditional update preventing TOCTOU races
            const updateResult = await prisma.post.updateMany({
                where: {
                    id,
                    status: post.status,
                    deletedAt: null,
                },
                data: updateData,
            });

            if (updateResult.count === 0) {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Conflict: The post was concurrently modified or removed.",
                    },
                    {
                        status: 409,
                    }
                );
            }

            updatedPost = await prisma.post.findUnique({
                where: {
                    id,
                },
            });
        }

        return NextResponse.json({
            success: true,
            post: updatedPost,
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