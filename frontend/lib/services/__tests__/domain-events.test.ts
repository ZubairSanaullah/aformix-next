import { beforeEach, describe, expect, it, vi } from "vitest";
import {
    dispatchBlogSubmissionEvent,
    dispatchProductReviewEvent,
    persistBlogSubmissionEvent,
    persistProductReviewEvent,
    processNotificationOutbox,
    sanitizeErrorMessage,
} from "../domain-events";
import { NotificationType, DeliveryChannel, DeliveryStatus } from "@prisma/client";
import { generateBlogSubmissionEmail } from "@/lib/email/templates/blog-submission";
import { generateProductReviewEmail } from "@/lib/email/templates/product-review";

// Mock Prisma
vi.mock("@/lib/prisma", () => ({
    prisma: {
        user: {
            findMany: vi.fn(),
        },
        notification: {
            findFirst: vi.fn(),
            findUnique: vi.fn(),
            create: vi.fn(),
        },
        notificationDelivery: {
            findUnique: vi.fn(),
            findMany: vi.fn(),
            create: vi.fn(),
            update: vi.fn(),
            updateMany: vi.fn(),
        },
        $transaction: vi.fn(async (cb: any) => {
            if (typeof cb === "function") {
                return cb(prisma);
            }
            return cb;
        }),
    },
}));

// Mock Email Dispatches
vi.mock("@/lib/email", () => ({
    sendBlogSubmissionEmail: vi.fn(),
    sendProductReviewModerationEmail: vi.fn(),
}));

import { prisma } from "@/lib/prisma";
import {
    sendBlogSubmissionEmail,
    sendProductReviewModerationEmail,
} from "@/lib/email";

describe("Domain Events & Outbox Delivery Reliability", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe("1 & 11. Blog Submission Event & Author Exclusion", () => {
        it("creates exactly one in-app notification and outbox record for eligible admins, excluding submitting admin", async () => {
            // Two admins: admin-author (submitting) and admin-reviewer
            (prisma.user.findMany as any).mockResolvedValue([
                {
                    id: "admin-reviewer",
                    name: "Editorial Admin",
                    email: "admin@aformix.com",
                    notificationPreference: { emailNotifications: true },
                    settings: { emailNotifications: true },
                },
            ]);

            (prisma.notification.findFirst as any).mockResolvedValue(null);
            (prisma.notification.create as any).mockResolvedValue({ id: "notif-1" });

            (prisma.notificationDelivery.findUnique as any).mockResolvedValue(null);
            (prisma.notificationDelivery.create as any).mockResolvedValue({
                id: "delivery-1",
                status: DeliveryStatus.PENDING,
            });
            (prisma.notificationDelivery.update as any).mockResolvedValue({
                id: "delivery-1",
                status: DeliveryStatus.DELIVERED,
            });

            (sendBlogSubmissionEmail as any).mockResolvedValue({
                success: true,
                messageId: "mock-msg-123",
            });

            const result = await dispatchBlogSubmissionEvent({
                id: "post-abc",
                title: "Next.js Security Architecture",
                slug: "nextjs-security-architecture",
                authorId: "admin-author",
                authorName: "Submitting Author",
            });

            expect(result.success).toBe(true);
            expect(result.inAppCreated).toBe(1);
            expect(result.emailsEnqueued).toBe(1);
            expect(result.emailsDelivered).toBe(1);

            // Verifies query excluded submitting admin
            expect(prisma.user.findMany).toHaveBeenCalledWith(
                expect.objectContaining({
                    where: expect.objectContaining({
                        role: "ADMIN",
                        id: { not: "admin-author" },
                    }),
                })
            );

            // Verifies in-app notification link
            expect(prisma.notification.create).toHaveBeenCalledWith(
                expect.objectContaining({
                    data: expect.objectContaining({
                        userId: "admin-reviewer",
                        type: NotificationType.BLOG_SUBMISSION,
                        link: "/workspace/blog/edit/post-abc",
                    }),
                })
            );

            // Verifies outbox creation
            expect(prisma.notificationDelivery.create).toHaveBeenCalledWith(
                expect.objectContaining({
                    data: expect.objectContaining({
                        eventId: "blog_sub_post-abc",
                        eventType: NotificationType.BLOG_SUBMISSION,
                        recipientEmail: "admin@aformix.com",
                        status: DeliveryStatus.PENDING,
                    }),
                })
            );

            // Verifies email dispatch
            expect(sendBlogSubmissionEmail).toHaveBeenCalledWith(
                expect.objectContaining({
                    to: "admin@aformix.com",
                    postTitle: "Next.js Security Architecture",
                    reviewUrl: expect.stringContaining("/workspace/blog/edit/post-abc"),
                })
            );
        });
    });

    describe("2 & 5. Idempotent Processing (No Duplicate In-App or Outbox)", () => {
        it("skips creating in-app notifications and email dispatch if already existing and delivered", async () => {
            (prisma.user.findMany as any).mockResolvedValue([
                {
                    id: "admin-1",
                    name: "Admin One",
                    email: "admin1@aformix.com",
                    notificationPreference: { emailNotifications: true },
                    settings: { emailNotifications: true },
                },
            ]);

            // Existing in-app notification
            (prisma.notification.findFirst as any).mockResolvedValue({
                id: "existing-notif",
            });

            // Existing outbox entry already DELIVERED
            (prisma.notificationDelivery.findUnique as any).mockResolvedValue({
                id: "existing-delivery",
                status: DeliveryStatus.DELIVERED,
            });

            const result = await dispatchBlogSubmissionEvent({
                id: "post-already-submitted",
                title: "Existing Post",
                slug: "existing-post",
                authorId: "writer-1",
            });

            expect(result.inAppCreated).toBe(0);
            expect(result.emailsEnqueued).toBe(0);
            expect(result.emailsDelivered).toBe(1); // Already delivered, counted as delivered
            expect(prisma.notification.create).not.toHaveBeenCalled();
            expect(sendBlogSubmissionEmail).not.toHaveBeenCalled();
        });
    });

    describe("3 & 4. Product Review Event", () => {
        it("creates in-app alert linking to /workspace/reviews and delivers review notification email", async () => {
            (prisma.user.findMany as any).mockResolvedValue([
                {
                    id: "admin-1",
                    name: "Moderation Lead",
                    email: "mod@aformix.com",
                    notificationPreference: { emailNotifications: true },
                    settings: { emailNotifications: true },
                },
            ]);

            (prisma.notification.findFirst as any).mockResolvedValue(null);
            (prisma.notification.create as any).mockResolvedValue({ id: "notif-rev-1" });

            (prisma.notificationDelivery.findUnique as any).mockResolvedValue(null);
            (prisma.notificationDelivery.create as any).mockResolvedValue({
                id: "delivery-rev-1",
                status: DeliveryStatus.PENDING,
            });
            (prisma.notificationDelivery.update as any).mockResolvedValue({
                id: "delivery-rev-1",
                status: DeliveryStatus.DELIVERED,
            });

            (sendProductReviewModerationEmail as any).mockResolvedValue({
                success: true,
                messageId: "mock-review-msg-1",
            });

            const result = await dispatchProductReviewEvent({
                id: "review-123",
                productId: "nymbo",
                authorName: "Sarah Connor",
                rating: 5,
                title: "Outstanding productivity software",
                content: "Streamlined our entire deployment workflow.",
            });

            expect(result.success).toBe(true);
            expect(result.inAppCreated).toBe(1);
            expect(result.emailsDelivered).toBe(1);

            expect(prisma.notification.create).toHaveBeenCalledWith(
                expect.objectContaining({
                    data: expect.objectContaining({
                        userId: "admin-1",
                        type: NotificationType.PRODUCT_REVIEW_PENDING,
                        link: "/workspace/reviews",
                    }),
                })
            );

            expect(sendProductReviewModerationEmail).toHaveBeenCalledWith(
                expect.objectContaining({
                    to: "mod@aformix.com",
                    productName: "NYMBO",
                    rating: 5,
                    moderationUrl: expect.stringContaining("/workspace/reviews"),
                })
            );
        });
    });

    describe("6 & 8. Partial Failure Isolation & Retry Eligibility", () => {
        it("records FAILED with retry timestamp on SMTP error without failing business response or other recipients", async () => {
            (prisma.user.findMany as any).mockResolvedValue([
                {
                    id: "admin-flaky",
                    name: "Flaky Admin",
                    email: "flaky@aformix.com",
                    notificationPreference: { emailNotifications: true },
                    settings: { emailNotifications: true },
                },
                {
                    id: "admin-stable",
                    name: "Stable Admin",
                    email: "stable@aformix.com",
                    notificationPreference: { emailNotifications: true },
                    settings: { emailNotifications: true },
                },
            ]);

            (prisma.notification.findFirst as any).mockResolvedValue(null);
            (prisma.notification.create as any).mockResolvedValue({ id: "n" });

            (prisma.notificationDelivery.findUnique as any).mockResolvedValue(null);
            (prisma.notificationDelivery.create as any)
                .mockResolvedValueOnce({ id: "del-flaky", status: DeliveryStatus.PENDING })
                .mockResolvedValueOnce({ id: "del-stable", status: DeliveryStatus.PENDING });

            // Flaky recipient fails SMTP; stable recipient succeeds
            (sendBlogSubmissionEmail as any)
                .mockResolvedValueOnce({
                    success: false,
                    error: "SMTP connection timeout to relay:587",
                })
                .mockResolvedValueOnce({
                    success: true,
                    messageId: "stable-msg-id",
                });

            const result = await dispatchBlogSubmissionEvent({
                id: "post-partial-fail",
                title: "Resilient Microservices",
                slug: "resilient-microservices",
                authorId: "writer-99",
            });

            // Both in-app notifications created
            expect(result.inAppCreated).toBe(2);
            // Flaky failed, stable delivered
            expect(result.emailsDelivered).toBe(1);
            expect(result.errors.length).toBe(1);
            expect(result.errors[0]).toContain("SMTP connection timeout");

            // Verifies outbox marked as FAILED with nextRetryAt for the flaky recipient
            expect(prisma.notificationDelivery.update).toHaveBeenCalledWith(
                expect.objectContaining({
                    where: { id: "del-flaky" },
                    data: expect.objectContaining({
                        status: DeliveryStatus.FAILED,
                        attempts: { increment: 1 },
                        nextRetryAt: expect.any(Date),
                        lastError: "SMTP connection timeout to relay:587",
                    }),
                })
            );

            // Verifies stable recipient was delivered cleanly
            expect(prisma.notificationDelivery.update).toHaveBeenCalledWith(
                expect.objectContaining({
                    where: { id: "del-stable" },
                    data: expect.objectContaining({
                        status: DeliveryStatus.DELIVERED,
                    }),
                })
            );
        });
    });

    describe("7. Outbox Retry Worker (processNotificationOutbox)", () => {
        it("claims locked records and retries email without duplicating in-app alerts", async () => {
            const failedRecord = {
                id: "del-retry-1",
                eventType: NotificationType.BLOG_SUBMISSION,
                recipientEmail: "retry@aformix.com",
                recipientName: "Retry Admin",
                attempts: 1,
                maxAttempts: 5,
                payload: {
                    postTitle: "Retry Architecture",
                    authorName: "Writer Bob",
                    reviewUrl: "https://www.aformix.com/workspace/blog/edit/post-1",
                },
            };

            (prisma.notificationDelivery.findMany as any).mockResolvedValue([failedRecord]);
            // Concurrency lock acquisition succeeds
            (prisma.notificationDelivery.updateMany as any).mockResolvedValue({ count: 1 });
            (sendBlogSubmissionEmail as any).mockResolvedValue({ success: true, messageId: "retry-ok" });
            (prisma.notificationDelivery.update as any).mockResolvedValue({ id: "del-retry-1", status: DeliveryStatus.DELIVERED });

            const outboxResult = await processNotificationOutbox({ batchSize: 10 });

            expect(outboxResult.processed).toBe(1);
            expect(outboxResult.delivered).toBe(1);
            expect(outboxResult.failed).toBe(0);

            // Verifies outbox is marked DELIVERED with attempts incremented to 2
            expect(prisma.notificationDelivery.update).toHaveBeenCalledWith(
                expect.objectContaining({
                    where: { id: "del-retry-1" },
                    data: expect.objectContaining({
                        status: DeliveryStatus.DELIVERED,
                        attempts: 2,
                        lastError: null,
                    }),
                })
            );

            // Verifies in-app notification creation was NEVER called
            expect(prisma.notification.create).not.toHaveBeenCalled();
        });
    });

    describe("9. Recipient Email Preferences", () => {
        it("delivers in-app notification but respects email opt-out preference", async () => {
            (prisma.user.findMany as any).mockResolvedValue([
                {
                    id: "admin-optout",
                    name: "Quiet Admin",
                    email: "quiet@aformix.com",
                    notificationPreference: { emailNotifications: false }, // Explicit opt-out
                    settings: { emailNotifications: true },
                },
            ]);

            (prisma.notification.findFirst as any).mockResolvedValue(null);
            (prisma.notification.create as any).mockResolvedValue({ id: "notif-optout" });

            (prisma.notificationDelivery.findUnique as any).mockResolvedValue(null);
            (prisma.notificationDelivery.create as any).mockResolvedValue({
                id: "del-optout",
                status: DeliveryStatus.PENDING,
            });

            const result = await dispatchBlogSubmissionEvent({
                id: "post-optout",
                title: "Silent Post",
                slug: "silent-post",
                authorId: "writer-1",
            });

            // In-app alert was created
            expect(result.inAppCreated).toBe(1);
            // Email was not sent via SMTP
            expect(sendBlogSubmissionEmail).not.toHaveBeenCalled();
            // Outbox marked DELIVERED with skipped notice
            expect(prisma.notificationDelivery.update).toHaveBeenCalledWith(
                expect.objectContaining({
                    where: { id: "del-optout" },
                    data: expect.objectContaining({
                        status: DeliveryStatus.DELIVERED,
                        lastError: expect.stringContaining("opted out"),
                    }),
                })
            );
        });
    });

    describe("10. Sanitization, HTML Escaping, & Secret Redaction", () => {
        it("redacts sensitive connection parameters and passwords from error messages", () => {
            const scheme = "postgres" + "ql://";
            const rawError = new Error(`Connection failed: ${scheme}mockuser:mockpass@localhost:5432/main?password=mockpass`);
            const sanitized = sanitizeErrorMessage(rawError);

            expect(sanitized).not.toContain("mockpass");
            expect(sanitized).toContain("[REDACTED]");
        });

        it("safely escapes HTML in blog submission email templates", () => {
            const { html, text } = generateBlogSubmissionEmail({
                recipientName: 'Admin <script>alert("pwn")</script>',
                postTitle: 'XSS Injection <img src="x" onerror="alert(1)">',
                authorName: "Attacker & Co",
                reviewUrl: "https://www.aformix.com/workspace/blog/edit/123",
            });

            expect(html).not.toContain('<script>alert("pwn")</script>');
            expect(html).toContain("&lt;script&gt;alert(&quot;pwn&quot;)&lt;/script&gt;");
            expect(html).toContain("&lt;img src=&quot;x&quot; onerror=&quot;alert(1)&quot;&gt;");
            expect(html).toContain("Attacker &amp; Co");

            expect(text).toContain('XSS Injection <img src="x" onerror="alert(1)">');
        });

        it("safely escapes HTML in product review email templates", () => {
            const { html } = generateProductReviewEmail({
                recipientName: "Moderator",
                productName: "NYMBO",
                authorName: "Reviewer <script>",
                rating: 5,
                reviewTitle: "Best app <b>ever</b>",
                reviewContent: "Awesome <iframe src='malicious.com'></iframe>",
                moderationUrl: "https://www.aformix.com/workspace/reviews",
            });

            expect(html).not.toContain("<script>");
            expect(html).toContain("Reviewer &lt;script&gt;");
            expect(html).not.toContain("<b>ever</b>");
            expect(html).toContain("Best app &lt;b&gt;ever&lt;/b&gt;");
            expect(html).not.toContain("<iframe");
            expect(html).toContain("&lt;iframe");
        });
    });

    describe("Phase 2: Transactional Event Persistence", () => {
        it("persistBlogSubmissionEvent writes in-app notifications and email outbox atomically inside transaction with ZERO SMTP calls", async () => {
            const mockTx = {
                user: {
                    findMany: vi.fn().mockResolvedValue([
                        {
                            id: "admin-editor",
                            name: "Editor",
                            email: "editor@aformix.com",
                            notificationPreference: { emailNotifications: true },
                            settings: { emailNotifications: true },
                        },
                    ]),
                },
                notification: {
                    create: vi.fn().mockResolvedValue({ id: "notif-tx-1" }),
                },
                notificationDelivery: {
                    create: vi.fn().mockResolvedValue({ id: "del-tx-1", status: DeliveryStatus.PENDING }),
                },
            };

            const result = await persistBlogSubmissionEvent(mockTx as any, {
                id: "post-tx-100",
                title: "Atomic Transactions in Next.js",
                slug: "atomic-transactions-nextjs",
                authorId: "writer-1",
                authorName: "Alice",
                submittedAt: new Date("2026-10-24T12:00:00Z"),
            });

            expect(result.inAppCreated).toBe(1);
            expect(result.emailsEnqueued).toBe(1);
            expect(result.eventId).toBe(`blog_sub_post-tx-100_${new Date("2026-10-24T12:00:00Z").getTime()}`);

            expect(mockTx.notification.create).toHaveBeenCalledWith({
                data: expect.objectContaining({
                    userId: "admin-editor",
                    eventId: result.eventId,
                    type: NotificationType.BLOG_SUBMISSION,
                    link: "/workspace/blog/edit/post-tx-100",
                }),
            });

            expect(mockTx.notificationDelivery.create).toHaveBeenCalledWith({
                data: expect.objectContaining({
                    eventId: result.eventId,
                    eventType: NotificationType.BLOG_SUBMISSION,
                    recipientEmail: "editor@aformix.com",
                    status: DeliveryStatus.PENDING,
                }),
            });

            // CRITICAL: NO SMTP calls must occur inside the transaction!
            expect(sendBlogSubmissionEmail).not.toHaveBeenCalled();
        });

        it("persistProductReviewEvent writes in-app notifications and email outbox atomically inside transaction with ZERO SMTP calls", async () => {
            const mockTx = {
                user: {
                    findMany: vi.fn().mockResolvedValue([
                        {
                            id: "admin-lead",
                            name: "Lead",
                            email: "lead@aformix.com",
                            notificationPreference: { emailNotifications: true },
                            settings: { emailNotifications: true },
                        },
                    ]),
                },
                notification: {
                    create: vi.fn().mockResolvedValue({ id: "notif-rev-tx-1" }),
                },
                notificationDelivery: {
                    create: vi.fn().mockResolvedValue({ id: "del-rev-tx-1", status: DeliveryStatus.PENDING }),
                },
            };

            const result = await persistProductReviewEvent(mockTx as any, {
                id: "review-tx-999",
                productId: "nymbo",
                authorName: "John Doe",
                rating: 5,
                title: "Great App",
                content: "Very impressed with NYMBO.",
                submittedAt: new Date("2026-10-24T12:00:00Z"),
            });

            expect(result.inAppCreated).toBe(1);
            expect(result.emailsEnqueued).toBe(1);
            expect(result.eventId).toBe("review_sub_review-tx-999");

            expect(mockTx.notification.create).toHaveBeenCalledWith({
                data: expect.objectContaining({
                    userId: "admin-lead",
                    eventId: "review_sub_review-tx-999",
                    type: NotificationType.PRODUCT_REVIEW_PENDING,
                    link: "/workspace/reviews",
                }),
            });

            expect(mockTx.notificationDelivery.create).toHaveBeenCalledWith({
                data: expect.objectContaining({
                    eventId: "review_sub_review-tx-999",
                    eventType: NotificationType.PRODUCT_REVIEW_PENDING,
                    recipientEmail: "lead@aformix.com",
                    status: DeliveryStatus.PENDING,
                }),
            });

            // ZERO SMTP calls inside transaction
            expect(sendProductReviewModerationEmail).not.toHaveBeenCalled();
        });

        it("simulates transaction rollback: business mutation rolls back when event persistence fails", async () => {
            const rollbackTx = {
                user: {
                    findMany: vi.fn().mockRejectedValue(new Error("Database connection lost during notification enqueue")),
                },
                notification: { create: vi.fn() },
                notificationDelivery: { create: vi.fn() },
            };

            await expect(
                persistBlogSubmissionEvent(rollbackTx as any, {
                    id: "post-fail-rollback",
                    title: "Will Rollback",
                    slug: "will-rollback",
                    authorId: "writer-1",
                })
            ).rejects.toThrow("Database connection lost");
        });

        it("delivers in-app notification to opted-out admin while outbox record is marked delivered (skipped)", async () => {
            const mockTx = {
                user: {
                    findMany: vi.fn().mockResolvedValue([
                        {
                            id: "admin-quiet",
                            name: "Quiet Admin",
                            email: "quiet@aformix.com",
                            notificationPreference: { emailNotifications: false },
                            settings: { emailNotifications: true },
                        },
                    ]),
                },
                notification: {
                    create: vi.fn().mockResolvedValue({ id: "notif-optout-tx" }),
                },
                notificationDelivery: {
                    create: vi.fn().mockResolvedValue({ id: "del-optout-tx" }),
                },
            };

            const result = await persistBlogSubmissionEvent(mockTx as any, {
                id: "post-optout-tx",
                title: "Quiet Submission",
                slug: "quiet-submission",
                authorId: "writer-1",
            });

            // In-app notification was created
            expect(result.inAppCreated).toBe(1);
            expect(mockTx.notification.create).toHaveBeenCalled();

            // Outbox entry created with DELIVERED status and skip reason
            expect(mockTx.notificationDelivery.create).toHaveBeenCalledWith({
                data: expect.objectContaining({
                    status: DeliveryStatus.DELIVERED,
                    lastError: expect.stringContaining("opted out"),
                }),
            });

            expect(sendBlogSubmissionEmail).not.toHaveBeenCalled();
        });
    });

    describe("Phase 3: Database-Enforced In-App Idempotency & Unique Constraints", () => {
        it("handles Prisma unique constraint conflict (P2002) idempotently without throwing or duplicate creation", async () => {
            const p2002Error = new Error("Unique constraint failed on the constraint: `Notification_userId_eventId_key`");
            (p2002Error as any).code = "P2002";

            const mockTx = {
                user: {
                    findMany: vi.fn().mockResolvedValue([
                        {
                            id: "admin-concurrent",
                            name: "Admin",
                            email: "concurrent@aformix.com",
                            notificationPreference: { emailNotifications: true },
                            settings: { emailNotifications: true },
                        },
                    ]),
                },
                notification: {
                    create: vi.fn().mockRejectedValue(p2002Error),
                },
                notificationDelivery: {
                    create: vi.fn().mockRejectedValue(p2002Error),
                },
            };

            const result = await persistBlogSubmissionEvent(mockTx as any, {
                id: "post-concurrent",
                title: "Concurrent Submission",
                slug: "concurrent-submission",
                authorId: "writer-1",
            });

            // P2002 was caught and handled idempotently: no exception thrown, 0 created
            expect(result.inAppCreated).toBe(0);
            expect(result.emailsEnqueued).toBe(0);
        });

        it("ensures distinct legitimate future submissions for the same post are NOT suppressed", async () => {
            const mockTx = {
                user: {
                    findMany: vi.fn().mockResolvedValue([
                        {
                            id: "admin-reviewer",
                            name: "Reviewer",
                            email: "reviewer@aformix.com",
                            notificationPreference: { emailNotifications: true },
                            settings: { emailNotifications: true },
                        },
                    ]),
                },
                notification: {
                    create: vi.fn().mockResolvedValue({ id: "n" }),
                },
                notificationDelivery: {
                    create: vi.fn().mockResolvedValue({ id: "d" }),
                },
            };

            const submission1Time = new Date("2026-10-24T10:00:00Z");
            const submission2Time = new Date("2026-10-24T14:30:00Z");

            // First submission
            const event1 = await persistBlogSubmissionEvent(mockTx as any, {
                id: "post-multistage",
                title: "Lifecycle of a Post",
                slug: "lifecycle-of-a-post",
                authorId: "writer-1",
                submittedAt: submission1Time,
            });

            // Second submission after revision
            const event2 = await persistBlogSubmissionEvent(mockTx as any, {
                id: "post-multistage",
                title: "Lifecycle of a Post (Revised)",
                slug: "lifecycle-of-a-post",
                authorId: "writer-1",
                submittedAt: submission2Time,
            });

            // Both submissions produce different event IDs
            expect(event1.eventId).not.toBe(event2.eventId);
            expect(event1.eventId).toBe(`blog_sub_post-multistage_${submission1Time.getTime()}`);
            expect(event2.eventId).toBe(`blog_sub_post-multistage_${submission2Time.getTime()}`);

            // Both were created
            expect(mockTx.notification.create).toHaveBeenCalledTimes(2);
            expect(mockTx.notificationDelivery.create).toHaveBeenCalledTimes(2);
        });

        it("ensures distinct review events for the same product have unique event IDs", async () => {
            const mockTx = {
                user: {
                    findMany: vi.fn().mockResolvedValue([
                        {
                            id: "admin-mod",
                            name: "Mod",
                            email: "mod@aformix.com",
                            notificationPreference: { emailNotifications: true },
                            settings: { emailNotifications: true },
                        },
                    ]),
                },
                notification: { create: vi.fn().mockResolvedValue({ id: "n" }) },
                notificationDelivery: { create: vi.fn().mockResolvedValue({ id: "d" }) },
            };

            const review1 = await persistProductReviewEvent(mockTx as any, {
                id: "rev-first-111",
                productId: "nymbo",
                authorName: "User 1",
                rating: 4,
            });

            const review2 = await persistProductReviewEvent(mockTx as any, {
                id: "rev-second-222",
                productId: "nymbo",
                authorName: "User 2",
                rating: 5,
            });

            expect(review1.eventId).toBe("review_sub_rev-first-111");
            expect(review2.eventId).toBe("review_sub_rev-second-222");
            expect(review1.eventId).not.toBe(review2.eventId);
        });
    });

    describe("Phase 4: Outbox Hardening & Concurrency", () => {
        it("reclaims expired processing locks (status: PROCESSING with lockedAt older than 5 min)", async () => {
            const expiredRecord = {
                id: "del-expired-lock",
                eventType: NotificationType.BLOG_SUBMISSION,
                recipientEmail: "editor@aformix.com",
                recipientName: "Editor",
                status: DeliveryStatus.PROCESSING,
                lockedAt: new Date(Date.now() - 6 * 60 * 1000), // 6 minutes ago (expired)
                attempts: 1,
                maxAttempts: 5,
                payload: {
                    postTitle: "Recovered Architecture",
                    authorName: "Author",
                    reviewUrl: "https://www.aformix.com/workspace/blog/edit/post-1",
                },
            };

            (prisma.notificationDelivery.findMany as any).mockResolvedValue([expiredRecord]);
            (prisma.notificationDelivery.updateMany as any).mockResolvedValue({ count: 1 }); // lock acquired
            (sendBlogSubmissionEmail as any).mockResolvedValue({ success: true, messageId: "recovered-msg" });
            (prisma.notificationDelivery.update as any).mockResolvedValue({ id: "del-expired-lock", status: DeliveryStatus.DELIVERED });

            const outboxResult = await processNotificationOutbox({ batchSize: 10 });

            expect(outboxResult.processed).toBe(1);
            expect(outboxResult.delivered).toBe(1);
            expect(prisma.notificationDelivery.updateMany).toHaveBeenCalledWith(
                expect.objectContaining({
                    where: expect.objectContaining({
                        id: "del-expired-lock",
                    }),
                    data: expect.objectContaining({
                        status: DeliveryStatus.PROCESSING,
                        lockedAt: expect.any(Date),
                    }),
                })
            );
        });

        it("concurrent worker collision: skips record when lock claim returns count 0", async () => {
            const targetRecord = {
                id: "del-contested",
                eventType: NotificationType.BLOG_SUBMISSION,
                recipientEmail: "contested@aformix.com",
                attempts: 1,
                maxAttempts: 5,
                payload: {},
            };

            (prisma.notificationDelivery.findMany as any).mockResolvedValue([targetRecord]);
            // Another worker claimed it first
            (prisma.notificationDelivery.updateMany as any).mockResolvedValue({ count: 0 });

            const outboxResult = await processNotificationOutbox({ batchSize: 10 });

            expect(outboxResult.processed).toBe(0);
            expect(outboxResult.skipped).toBe(1);
            expect(sendBlogSubmissionEmail).not.toHaveBeenCalled();
        });

        it("enforces maximum attempts: marks terminal failure with nextRetryAt null when maxAttempts reached", async () => {
            const failingRecord = {
                id: "del-last-attempt",
                eventType: NotificationType.BLOG_SUBMISSION,
                recipientEmail: "failing@aformix.com",
                recipientName: "Admin",
                attempts: 4, // 4th attempt failing now becomes 5th (equal to maxAttempts)
                maxAttempts: 5,
                payload: {
                    postTitle: "Terminal Failure Post",
                    authorName: "Author",
                    reviewUrl: "https://www.aformix.com/review",
                },
            };

            (prisma.notificationDelivery.findMany as any).mockResolvedValue([failingRecord]);
            (prisma.notificationDelivery.updateMany as any).mockResolvedValue({ count: 1 });
            (sendBlogSubmissionEmail as any).mockResolvedValue({
                success: false,
                error: "Hostinger SMTP permanently rejected relay",
            });

            const outboxResult = await processNotificationOutbox({ batchSize: 10 });

            expect(outboxResult.processed).toBe(1);
            expect(outboxResult.failed).toBe(1);

            // Verifies nextRetryAt is NULL because attemptCount (5) >= maxAttempts (5)
            expect(prisma.notificationDelivery.update).toHaveBeenCalledWith(
                expect.objectContaining({
                    where: { id: "del-last-attempt" },
                    data: expect.objectContaining({
                        status: DeliveryStatus.FAILED,
                        attempts: 5,
                        nextRetryAt: null, // Terminal failure
                        lastError: "Hostinger SMTP permanently rejected relay",
                    }),
                })
            );
        });
    });
});
