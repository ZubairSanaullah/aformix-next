import { prisma } from "@/lib/prisma";
import {
    NotificationType,
    DeliveryChannel,
    DeliveryStatus,
    type NotificationDelivery,
    type Prisma,
} from "@prisma/client";
import {
    sendBlogSubmissionEmail,
    sendProductReviewModerationEmail,
} from "@/lib/email";

export interface BlogSubmissionEventPayload {
    id: string;
    title: string;
    slug: string;
    authorId: string;
    authorName?: string;
    submittedAt?: Date;
    eventId?: string;
}

export interface ProductReviewEventPayload {
    id: string;
    productId: string;
    authorName: string;
    rating: number;
    title?: string | null;
    content?: string | null;
    submittedAt?: Date;
    eventId?: string;
}

export interface DispatchResult {
    success: boolean;
    eventId: string;
    inAppCreated: number;
    emailsEnqueued: number;
    emailsDelivered: number;
    errors: string[];
}

export interface OutboxProcessResult {
    processed: number;
    delivered: number;
    failed: number;
    skipped: number;
}

function getAppBaseUrl(): string {
    return process.env.APP_URL || process.env.NEXTAUTH_URL || "https://www.aformix.com";
}

/**
 * Sanitizes error messages to prevent storing or logging secrets, authorization tokens,
 * passwords, or sensitive connection parameters.
 */
export function sanitizeErrorMessage(error: unknown): string {
    if (!error) return "Unknown error";
    let message = error instanceof Error ? error.message : String(error);

    // Redact password parameters, auth tokens, and connection strings
    message = message.replace(/(password|pass|secret|token|auth)=[^&;\s]+/gi, "$1=[REDACTED]");
    message = message.replace(/Bearer\s+[A-Za-z0-9._~+/-]+/gi, "Bearer [REDACTED]");
    message = message.replace(/(smtp|smtps|postgres|postgresql|http|https):\/\/[^:]+:[^@]+@/gi, "$1://[REDACTED]:[REDACTED]@");
    message = message.replace(/\/\/[^@]+@/gi, "//[REDACTED]@");
    message = message.replace(/:([^:@\s]{4,})@/gi, ":[REDACTED]@");

    // Clamp length to prevent unbounded error text
    return message.slice(0, 500).trim();
}

/**
 * Resolves active workspace administrators with email preferences.
 * Checks NotificationPreference first, falling back to UserSettings, defaulting to true.
 * Accepts optional client (transaction or standard prisma instance).
 */
async function getAdminRecipients(clientOrUserId?: any, maybeUserId?: string) {
    let client: any = prisma;
    let excludeUserId: string | undefined = undefined;

    if (typeof clientOrUserId === "string") {
        excludeUserId = clientOrUserId;
    } else if (clientOrUserId && typeof clientOrUserId === "object") {
        client = clientOrUserId;
        excludeUserId = maybeUserId;
    }

    const userModel = client?.user ?? prisma?.user;
    if (typeof userModel?.findMany !== "function") {
        return [];
    }

    const admins = await userModel.findMany({
        where: {
            role: "ADMIN",
            ...(excludeUserId ? { id: { not: excludeUserId } } : {}),
        },
        select: {
            id: true,
            name: true,
            email: true,
            notificationPreference: {
                select: {
                    emailNotifications: true,
                },
            },
            settings: {
                select: {
                    emailNotifications: true,
                },
            },
        },
    });

    return admins.map((admin: any) => {
        const wantsEmail =
            admin.notificationPreference?.emailNotifications ??
            admin.settings?.emailNotifications ??
            true;

        return {
            id: admin.id,
            name: admin.name,
            email: admin.email,
            wantsEmail,
        };
    });
}

/**
 * Persists blog submission domain event records (in-app notifications and email outbox entries)
 * atomically inside a caller-provided database transaction.
 *
 * Guarantees:
 * 1. Atomicity with the business mutation (post status CAS update).
 * 2. Database-enforced idempotency via unique constraints.
 * 3. Zero SMTP network calls inside the transaction.
 * 4. Opted-out recipients receive in-app notifications while their outbox entries are marked skipped/delivered.
 */
export async function persistBlogSubmissionEvent(
    tx: Prisma.TransactionClient | typeof prisma,
    payload: BlogSubmissionEventPayload
): Promise<{ inAppCreated: number; emailsEnqueued: number; eventId: string }> {
    const submittedAt = payload.submittedAt ?? new Date();
    const eventId =
        payload.eventId ??
        (payload.submittedAt
            ? `blog_sub_${payload.id}_${new Date(payload.submittedAt).getTime()}`
            : `blog_sub_${payload.id}`);

    const result = {
        inAppCreated: 0,
        emailsEnqueued: 0,
        eventId,
    };

    const admins = await getAdminRecipients(tx, payload.authorId);
    if (admins.length === 0) {
        return result;
    }

    const reviewLink = `/workspace/blog/edit/${payload.id}`;
    const absoluteReviewUrl = `${getAppBaseUrl()}${reviewLink}`;
    const authorDisplay = payload.authorName || "Aformix Writer";

    for (const admin of admins) {
        // 1. Conflict-safe In-App Notification (Idempotent via @@unique([userId, eventId]))
        try {
            await tx.notification.create({
                data: {
                    userId: admin.id,
                    eventId,
                    type: NotificationType.BLOG_SUBMISSION,
                    title: "Blog Post Submitted for Review",
                    message: `"${payload.title}" by ${authorDisplay} is awaiting editorial review.`,
                    link: reviewLink,
                    metadata: {
                        eventId,
                        entityId: payload.id,
                        authorId: payload.authorId,
                        authorName: authorDisplay,
                    },
                },
            });
            result.inAppCreated += 1;
        } catch (inAppErr: any) {
            if (inAppErr?.code === "P2002" || inAppErr?.message?.includes("Unique constraint")) {
                // Idempotent duplicate: already persisted
            } else {
                throw inAppErr;
            }
        }

        // 2. Outbox Enqueue (ZERO SMTP network calls inside transaction!)
        if (!admin.email) continue;

        try {
            const initialStatus = admin.wantsEmail ? DeliveryStatus.PENDING : DeliveryStatus.DELIVERED;
            const skipReason = admin.wantsEmail
                ? null
                : "Skipped: Recipient opted out of email notifications in settings";
            const deliveredAt = admin.wantsEmail ? null : new Date();

            await tx.notificationDelivery.create({
                data: {
                    eventId,
                    eventType: NotificationType.BLOG_SUBMISSION,
                    entityId: payload.id,
                    channel: DeliveryChannel.EMAIL,
                    recipientEmail: admin.email,
                    recipientName: admin.name,
                    userId: admin.id,
                    subject: `Editorial Review Required: "${payload.title}"`,
                    payload: {
                        postTitle: payload.title,
                        authorName: authorDisplay,
                        reviewUrl: absoluteReviewUrl,
                        submittedAt: submittedAt.toISOString(),
                    },
                    status: initialStatus,
                    deliveredAt,
                    lastError: skipReason,
                },
            });
            result.emailsEnqueued += 1;
        } catch (deliveryErr: any) {
            if (deliveryErr?.code === "P2002" || deliveryErr?.message?.includes("Unique constraint")) {
                // Idempotent duplicate: already enqueued
            } else {
                throw deliveryErr;
            }
        }
    }

    return result;
}

/**
 * Persists product review moderation event records (in-app notifications and email outbox entries)
 * atomically inside a caller-provided database transaction.
 *
 * Guarantees:
 * 1. Atomicity with review creation.
 * 2. Database-enforced idempotency via unique constraints.
 * 3. Zero SMTP network calls inside the transaction.
 * 4. Distinct review entities generate distinct events without suppression.
 */
export async function persistProductReviewEvent(
    tx: Prisma.TransactionClient | typeof prisma,
    payload: ProductReviewEventPayload
): Promise<{ inAppCreated: number; emailsEnqueued: number; eventId: string }> {
    const submittedAt = payload.submittedAt ?? new Date();
    const eventId = payload.eventId ?? `review_sub_${payload.id}`;

    const result = {
        inAppCreated: 0,
        emailsEnqueued: 0,
        eventId,
    };

    const admins = await getAdminRecipients(tx);
    if (admins.length === 0) {
        return result;
    }

    const moderationLink = "/workspace/reviews";
    const absoluteModerationUrl = `${getAppBaseUrl()}${moderationLink}`;
    const productName = payload.productId.toUpperCase();

    for (const admin of admins) {
        // 1. Conflict-safe In-App Notification (Idempotent via @@unique([userId, eventId]))
        try {
            await tx.notification.create({
                data: {
                    userId: admin.id,
                    eventId,
                    type: NotificationType.PRODUCT_REVIEW_PENDING,
                    title: `New ${productName} Review Submitted`,
                    message: `${payload.authorName} left a ${payload.rating}-star review for ${productName} awaiting moderation.`,
                    link: moderationLink,
                    metadata: {
                        eventId,
                        entityId: payload.id,
                        productId: payload.productId,
                        rating: payload.rating,
                        authorName: payload.authorName,
                    },
                },
            });
            result.inAppCreated += 1;
        } catch (inAppErr: any) {
            if (inAppErr?.code === "P2002" || inAppErr?.message?.includes("Unique constraint")) {
                // Idempotent duplicate: already persisted
            } else {
                throw inAppErr;
            }
        }

        // 2. Outbox Enqueue (ZERO SMTP network calls inside transaction!)
        if (!admin.email) continue;

        try {
            const initialStatus = admin.wantsEmail ? DeliveryStatus.PENDING : DeliveryStatus.DELIVERED;
            const skipReason = admin.wantsEmail
                ? null
                : "Skipped: Recipient opted out of email notifications in settings";
            const deliveredAt = admin.wantsEmail ? null : new Date();

            await tx.notificationDelivery.create({
                data: {
                    eventId,
                    eventType: NotificationType.PRODUCT_REVIEW_PENDING,
                    entityId: payload.id,
                    channel: DeliveryChannel.EMAIL,
                    recipientEmail: admin.email,
                    recipientName: admin.name,
                    userId: admin.id,
                    subject: `Product Review Awaiting Moderation: ${productName} (${payload.rating}/5)`,
                    payload: {
                        productName,
                        authorName: payload.authorName,
                        rating: payload.rating,
                        reviewTitle: payload.title || null,
                        reviewContent: payload.content || null,
                        moderationUrl: absoluteModerationUrl,
                        submittedAt: submittedAt.toISOString(),
                    },
                    status: initialStatus,
                    deliveredAt,
                    lastError: skipReason,
                },
            });
            result.emailsEnqueued += 1;
        } catch (deliveryErr: any) {
            if (deliveryErr?.code === "P2002" || deliveryErr?.message?.includes("Unique constraint")) {
                // Idempotent duplicate: already enqueued
            } else {
                throw deliveryErr;
            }
        }
    }

    return result;
}

/**
 * Dispatches a domain event for a blog post genuinely transitioning to PENDING_REVIEW.
 * 1. Resolves administrator recipients (excluding submitting admin to avoid self-spam).
 * 2. Deduplicates and creates in-app notifications.
 * 3. Enqueues and attempts immediate delivery of transactional emails via durable outbox.
 * 4. Isolates all failures so the caller's response is never rolled back or broken.
 */
export async function dispatchBlogSubmissionEvent(
    payload: BlogSubmissionEventPayload
): Promise<DispatchResult> {
    const submittedAt = payload.submittedAt ?? new Date();
    const eventId =
        payload.eventId ??
        (payload.submittedAt
            ? `blog_sub_${payload.id}_${new Date(payload.submittedAt).getTime()}`
            : `blog_sub_${payload.id}`);

    const result: DispatchResult = {
        success: true,
        eventId,
        inAppCreated: 0,
        emailsEnqueued: 0,
        emailsDelivered: 0,
        errors: [],
    };

    try {
        const admins = await getAdminRecipients(prisma, payload.authorId);
        if (admins.length === 0) {
            return result;
        }

        const reviewLink = `/workspace/blog/edit/${payload.id}`;
        const absoluteReviewUrl = `${getAppBaseUrl()}${reviewLink}`;
        const authorDisplay = payload.authorName || "Aformix Writer";

        for (const admin of admins) {
            // 1. In-App Notification (Idempotent: at most once per post & admin)
            try {
                let existingNotification: any = null;
                try {
                    if (typeof prisma.notification?.findUnique === "function") {
                        existingNotification = await prisma.notification.findUnique({
                            where: {
                                userId_eventId: {
                                    userId: admin.id,
                                    eventId,
                                },
                            },
                        });
                    }
                } catch {
                    existingNotification = null;
                }

                if (!existingNotification) {
                    try {
                        if (typeof prisma.notification?.findFirst === "function") {
                            existingNotification = await prisma.notification.findFirst({
                                where: {
                                    userId: admin.id,
                                    type: NotificationType.BLOG_SUBMISSION,
                                    link: reviewLink,
                                },
                            });
                        }
                    } catch {
                        existingNotification = null;
                    }
                }

                if (!existingNotification) {
                    await prisma.notification.create({
                        data: {
                            userId: admin.id,
                            eventId,
                            type: NotificationType.BLOG_SUBMISSION,
                            title: "Blog Post Submitted for Review",
                            message: `"${payload.title}" by ${authorDisplay} is awaiting editorial review.`,
                            link: reviewLink,
                            metadata: {
                                eventId,
                                entityId: payload.id,
                                authorId: payload.authorId,
                                authorName: authorDisplay,
                            },
                        },
                    });
                    result.inAppCreated += 1;
                }
            } catch (inAppErr: any) {
                if (inAppErr?.code === "P2002" || inAppErr?.message?.includes("Unique constraint")) {
                    // Idempotent duplicate suppressed
                } else {
                    const msg = `In-app notification failed for admin ${admin.id}: ${sanitizeErrorMessage(inAppErr)}`;
                    result.errors.push(msg);
                    console.error(`[DOMAIN_EVENT:BLOG_SUBMISSION:IN_APP] ${msg}`);
                }
            }

            // 2. Outbox Enqueue & Immediate Email Delivery
            if (!admin.email) continue;

            try {
                // Idempotent outbox insert
                let outboxEntry = await prisma.notificationDelivery.findUnique({
                    where: {
                        eventId_recipientEmail_channel: {
                            eventId,
                            recipientEmail: admin.email,
                            channel: DeliveryChannel.EMAIL,
                        },
                    },
                });

                if (!outboxEntry) {
                    outboxEntry = await prisma.notificationDelivery.create({
                        data: {
                            eventId,
                            eventType: NotificationType.BLOG_SUBMISSION,
                            entityId: payload.id,
                            channel: DeliveryChannel.EMAIL,
                            recipientEmail: admin.email,
                            recipientName: admin.name,
                            userId: admin.id,
                            subject: `Editorial Review Required: "${payload.title}"`,
                            payload: {
                                postTitle: payload.title,
                                authorName: authorDisplay,
                                reviewUrl: absoluteReviewUrl,
                                submittedAt: submittedAt.toISOString(),
                            },
                            status: DeliveryStatus.PENDING,
                        },
                    });
                    result.emailsEnqueued += 1;
                }

                // If already delivered, skip
                if (outboxEntry.status === DeliveryStatus.DELIVERED) {
                    result.emailsDelivered += 1;
                    continue;
                }

                // Check admin email opt-out preference
                if (!admin.wantsEmail) {
                    await prisma.notificationDelivery.update({
                        where: { id: outboxEntry.id },
                        data: {
                            status: DeliveryStatus.DELIVERED,
                            deliveredAt: new Date(),
                            lastError: "Skipped: Recipient opted out of email notifications in settings",
                        },
                    });
                    continue;
                }

                // Attempt delivery
                const now = new Date();
                const sendResult = await sendBlogSubmissionEmail({
                    to: admin.email,
                    recipientName: admin.name,
                    postTitle: payload.title,
                    authorName: authorDisplay,
                    submittedAt,
                    reviewUrl: absoluteReviewUrl,
                });

                if (sendResult.success && sendResult.messageId) {
                    await prisma.notificationDelivery.update({
                        where: { id: outboxEntry.id },
                        data: {
                            status: DeliveryStatus.DELIVERED,
                            deliveredAt: now,
                            lastAttemptAt: now,
                            attempts: { increment: 1 },
                            lastError: null,
                        },
                    });
                    result.emailsDelivered += 1;
                } else {
                    const sanitizedErr = sanitizeErrorMessage(sendResult.error || "SMTP send failed");
                    await prisma.notificationDelivery.update({
                        where: { id: outboxEntry.id },
                        data: {
                            status: DeliveryStatus.FAILED,
                            lastAttemptAt: now,
                            attempts: { increment: 1 },
                            nextRetryAt: new Date(Date.now() + 60_000), // 1 min backoff
                            lastError: sanitizedErr,
                        },
                    });
                    result.errors.push(`Email delivery failed to ${admin.email}: ${sanitizedErr}`);
                }
            } catch (emailErr) {
                const msg = `Email dispatch exception for admin ${admin.email}: ${sanitizeErrorMessage(emailErr)}`;
                result.errors.push(msg);
                console.error(`[DOMAIN_EVENT:BLOG_SUBMISSION:EMAIL] ${msg}`);
            }
        }
    } catch (globalErr) {
        result.success = false;
        const msg = `Global event dispatch error: ${sanitizeErrorMessage(globalErr)}`;
        result.errors.push(msg);
        console.error(`[DOMAIN_EVENT:BLOG_SUBMISSION:FATAL] ${msg}`);
    }

    return result;
}

/**
 * Dispatches a domain event for a new pending product review.
 * 1. Resolves all administrators.
 * 2. Deduplicates and creates in-app notifications linking to /workspace/reviews.
 * 3. Enqueues and attempts immediate email dispatch via durable outbox.
 * 4. Isolates failures to safeguard customer review creation response.
 */
export async function dispatchProductReviewEvent(
    payload: ProductReviewEventPayload
): Promise<DispatchResult> {
    const submittedAt = payload.submittedAt ?? new Date();
    const eventId = payload.eventId ?? `review_sub_${payload.id}`;
    const result: DispatchResult = {
        success: true,
        eventId,
        inAppCreated: 0,
        emailsEnqueued: 0,
        emailsDelivered: 0,
        errors: [],
    };

    try {
        const admins = await getAdminRecipients(prisma);
        if (admins.length === 0) {
            return result;
        }

        const moderationLink = "/workspace/reviews";
        const absoluteModerationUrl = `${getAppBaseUrl()}${moderationLink}`;
        const productName = payload.productId.toUpperCase();

        for (const admin of admins) {
            // 1. In-App Notification (Idempotent: at most once per review & admin)
            try {
                let existingNotification: any = null;
                try {
                    if (typeof prisma.notification?.findUnique === "function") {
                        existingNotification = await prisma.notification.findUnique({
                            where: {
                                userId_eventId: {
                                    userId: admin.id,
                                    eventId,
                                },
                            },
                        });
                    }
                } catch {
                    existingNotification = null;
                }

                if (!existingNotification) {
                    try {
                        if (typeof prisma.notification?.findFirst === "function") {
                            existingNotification = await prisma.notification.findFirst({
                                where: {
                                    userId: admin.id,
                                    type: NotificationType.PRODUCT_REVIEW_PENDING,
                                    metadata: {
                                        path: ["entityId"],
                                        equals: payload.id,
                                    },
                                },
                            });
                        }
                    } catch {
                        existingNotification = null;
                    }
                }

                if (!existingNotification) {
                    await prisma.notification.create({
                        data: {
                            userId: admin.id,
                            eventId,
                            type: NotificationType.PRODUCT_REVIEW_PENDING,
                            title: `New ${productName} Review Submitted`,
                            message: `${payload.authorName} left a ${payload.rating}-star review for ${productName} awaiting moderation.`,
                            link: moderationLink,
                            metadata: {
                                eventId,
                                entityId: payload.id,
                                productId: payload.productId,
                                rating: payload.rating,
                                authorName: payload.authorName,
                            },
                        },
                    });
                    result.inAppCreated += 1;
                }
            } catch (inAppErr: any) {
                if (inAppErr?.code === "P2002" || inAppErr?.message?.includes("Unique constraint")) {
                    // Idempotent duplicate suppressed
                } else {
                    const msg = `In-app review notification failed for admin ${admin.id}: ${sanitizeErrorMessage(inAppErr)}`;
                    result.errors.push(msg);
                    console.error(`[DOMAIN_EVENT:PRODUCT_REVIEW:IN_APP] ${msg}`);
                }
            }

            // 2. Outbox Enqueue & Immediate Delivery
            if (!admin.email) continue;

            try {
                let outboxEntry = await prisma.notificationDelivery.findUnique({
                    where: {
                        eventId_recipientEmail_channel: {
                            eventId,
                            recipientEmail: admin.email,
                            channel: DeliveryChannel.EMAIL,
                        },
                    },
                });

                if (!outboxEntry) {
                    outboxEntry = await prisma.notificationDelivery.create({
                        data: {
                            eventId,
                            eventType: NotificationType.PRODUCT_REVIEW_PENDING,
                            entityId: payload.id,
                            channel: DeliveryChannel.EMAIL,
                            recipientEmail: admin.email,
                            recipientName: admin.name,
                            userId: admin.id,
                            subject: `Product Review Awaiting Moderation: ${productName} (${payload.rating}/5)`,
                            payload: {
                                productName,
                                authorName: payload.authorName,
                                rating: payload.rating,
                                reviewTitle: payload.title || null,
                                reviewContent: payload.content || null,
                                moderationUrl: absoluteModerationUrl,
                                submittedAt: submittedAt.toISOString(),
                            },
                            status: DeliveryStatus.PENDING,
                        },
                    });
                    result.emailsEnqueued += 1;
                }

                if (outboxEntry.status === DeliveryStatus.DELIVERED) {
                    result.emailsDelivered += 1;
                    continue;
                }

                if (!admin.wantsEmail) {
                    await prisma.notificationDelivery.update({
                        where: { id: outboxEntry.id },
                        data: {
                            status: DeliveryStatus.DELIVERED,
                            deliveredAt: new Date(),
                            lastError: "Skipped: Recipient opted out of email notifications in settings",
                        },
                    });
                    continue;
                }

                const now = new Date();
                const sendResult = await sendProductReviewModerationEmail({
                    to: admin.email,
                    recipientName: admin.name,
                    productName,
                    authorName: payload.authorName,
                    rating: payload.rating,
                    reviewTitle: payload.title,
                    reviewContent: payload.content,
                    submittedAt,
                    moderationUrl: absoluteModerationUrl,
                });

                if (sendResult.success && sendResult.messageId) {
                    await prisma.notificationDelivery.update({
                        where: { id: outboxEntry.id },
                        data: {
                            status: DeliveryStatus.DELIVERED,
                            deliveredAt: now,
                            lastAttemptAt: now,
                            attempts: { increment: 1 },
                            lastError: null,
                        },
                    });
                    result.emailsDelivered += 1;
                } else {
                    const sanitizedErr = sanitizeErrorMessage(sendResult.error || "SMTP send failed");
                    await prisma.notificationDelivery.update({
                        where: { id: outboxEntry.id },
                        data: {
                            status: DeliveryStatus.FAILED,
                            lastAttemptAt: now,
                            attempts: { increment: 1 },
                            nextRetryAt: new Date(Date.now() + 60_000),
                            lastError: sanitizedErr,
                        },
                    });
                    result.errors.push(`Email delivery failed to ${admin.email}: ${sanitizedErr}`);
                }
            } catch (emailErr) {
                const msg = `Email dispatch exception for admin ${admin.email}: ${sanitizeErrorMessage(emailErr)}`;
                result.errors.push(msg);
                console.error(`[DOMAIN_EVENT:PRODUCT_REVIEW:EMAIL] ${msg}`);
            }
        }
    } catch (globalErr) {
        result.success = false;
        const msg = `Global review event error: ${sanitizeErrorMessage(globalErr)}`;
        result.errors.push(msg);
        console.error(`[DOMAIN_EVENT:PRODUCT_REVIEW:FATAL] ${msg}`);
    }

    return result;
}

/**
 * Processes pending or retryable outbox entries with atomic concurrency locking,
 * expired lock reclamation, exponential backoff, and strict error sanitization.
 */
export async function processNotificationOutbox(options?: {
    batchSize?: number;
    forceRetry?: boolean;
}): Promise<OutboxProcessResult> {
    const rawBatchSize = typeof options?.batchSize === "number" ? options.batchSize : 20;
    const batchSize = Math.max(1, Math.min(50, Math.floor(rawBatchSize) || 20));
    const now = new Date();
    const lockExpiryCutoff = new Date(now.getTime() - 5 * 60 * 1000); // 5-minute lock expiry
    const result: OutboxProcessResult = {
        processed: 0,
        delivered: 0,
        failed: 0,
        skipped: 0,
    };

    // 1. Find eligible pending/failed records or expired processing locks
    if (typeof prisma?.notificationDelivery?.findMany !== "function") {
        return result;
    }

    const eligibleRecords = await prisma.notificationDelivery.findMany({
        where: {
            channel: DeliveryChannel.EMAIL,
            OR: [
                {
                    status: { in: [DeliveryStatus.PENDING, DeliveryStatus.FAILED] },
                    ...(options?.forceRetry
                        ? {}
                        : {
                              OR: [
                                  { nextRetryAt: null },
                                  { nextRetryAt: { lte: now } },
                              ],
                          }),
                    OR: [
                        { lockedAt: null },
                        { lockedAt: { lt: lockExpiryCutoff } },
                    ],
                },
                {
                    status: DeliveryStatus.PROCESSING,
                    lockedAt: { lt: lockExpiryCutoff },
                },
            ],
            attempts: { lt: 5 },
        },
        take: batchSize,
        orderBy: { createdAt: "asc" },
    });

    for (const record of eligibleRecords) {
        // Enforce maxAttempts
        if (record.attempts >= record.maxAttempts) {
            result.skipped += 1;
            continue;
        }

        // Atomic lock acquisition preventing concurrent worker collision & reclaiming expired locks
        const lockClaim = await prisma.notificationDelivery.updateMany({
            where: {
                id: record.id,
                OR: [
                    {
                        status: { in: [DeliveryStatus.PENDING, DeliveryStatus.FAILED] },
                        OR: [
                            { lockedAt: null },
                            { lockedAt: { lt: lockExpiryCutoff } },
                        ],
                    },
                    {
                        status: DeliveryStatus.PROCESSING,
                        lockedAt: { lt: lockExpiryCutoff },
                    },
                ],
            },
            data: {
                status: DeliveryStatus.PROCESSING,
                lockedAt: now,
            },
        });

        if (lockClaim.count === 0) {
            result.skipped += 1;
            continue;
        }

        result.processed += 1;

        try {
            const payload = record.payload as any;
            let sendResult: { success: boolean; messageId?: string; error?: string } = {
                success: false,
                error: "Unknown event type",
            };

            if (record.eventType === NotificationType.BLOG_SUBMISSION) {
                sendResult = await sendBlogSubmissionEmail({
                    to: record.recipientEmail,
                    recipientName: record.recipientName,
                    postTitle: payload.postTitle,
                    authorName: payload.authorName,
                    submittedAt: payload.submittedAt ? new Date(payload.submittedAt) : undefined,
                    reviewUrl: payload.reviewUrl,
                });
            } else if (record.eventType === NotificationType.PRODUCT_REVIEW_PENDING) {
                sendResult = await sendProductReviewModerationEmail({
                    to: record.recipientEmail,
                    recipientName: record.recipientName,
                    productName: payload.productName,
                    authorName: payload.authorName,
                    rating: payload.rating,
                    reviewTitle: payload.reviewTitle,
                    reviewContent: payload.reviewContent,
                    submittedAt: payload.submittedAt ? new Date(payload.submittedAt) : undefined,
                    moderationUrl: payload.moderationUrl,
                });
            }

            const attemptCount = record.attempts + 1;
            const finishTime = new Date();

            if (sendResult.success && sendResult.messageId) {
                await prisma.notificationDelivery.update({
                    where: { id: record.id },
                    data: {
                        status: DeliveryStatus.DELIVERED,
                        deliveredAt: finishTime,
                        lastAttemptAt: finishTime,
                        attempts: attemptCount,
                        lockedAt: null,
                        lastError: null,
                    },
                });
                result.delivered += 1;
            } else {
                // Exponential backoff: 1m, 2m, 4m, 8m, 16m up to 1 hr
                const backoffMinutes = Math.min(60, Math.pow(2, attemptCount - 1));
                const nextRetry =
                    attemptCount >= record.maxAttempts
                        ? null
                        : new Date(finishTime.getTime() + backoffMinutes * 60_000);
                const sanitizedErr = sanitizeErrorMessage(
                    sendResult.error || "SMTP delivery failed without specific error message"
                );

                await prisma.notificationDelivery.update({
                    where: { id: record.id },
                    data: {
                        status: DeliveryStatus.FAILED,
                        lastAttemptAt: finishTime,
                        attempts: attemptCount,
                        nextRetryAt: nextRetry,
                        lockedAt: null,
                        lastError: sanitizedErr,
                    },
                });
                result.failed += 1;
            }
        } catch (workerErr) {
            const sanitizedErr = sanitizeErrorMessage(workerErr);
            const finishTime = new Date();
            const attemptCount = record.attempts + 1;
            const backoffMinutes = Math.min(60, Math.pow(2, attemptCount - 1));
            const nextRetry =
                attemptCount >= record.maxAttempts
                    ? null
                    : new Date(finishTime.getTime() + backoffMinutes * 60_000);

            await prisma.notificationDelivery.update({
                where: { id: record.id },
                data: {
                    status: DeliveryStatus.FAILED,
                    lastAttemptAt: finishTime,
                    attempts: attemptCount,
                    nextRetryAt: nextRetry,
                    lockedAt: null,
                    lastError: sanitizedErr,
                },
            });
            result.failed += 1;
        }
    }

    return result;
}
