import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { DeliveryStatus, NotificationType } from "@prisma/client";

// Mock auth
vi.mock("@/auth", () => ({
    auth: vi.fn(),
}));

// Mock prisma
vi.mock("@/lib/prisma", () => {
    const mockPrisma: any = {
        user: {
            findUnique: vi.fn(),
            findMany: vi.fn(),
        },
        post: {
            findUnique: vi.fn(),
            updateMany: vi.fn(),
        },
        productReview: {
            findFirst: vi.fn(),
            create: vi.fn(),
        },
        notification: {
            findFirst: vi.fn(),
            findUnique: vi.fn(),
            create: vi.fn(),
        },
        notificationDelivery: {
            findMany: vi.fn().mockResolvedValue([]),
            findUnique: vi.fn(),
            create: vi.fn(),
            update: vi.fn(),
            updateMany: vi.fn(),
        },
        $transaction: vi.fn(),
    };
    return { prisma: mockPrisma };
});

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { PATCH as updatePostStatus } from "@/app/api/posts/[id]/status/route";
import { POST as createReview } from "@/app/api/products/[product]/reviews/route";

describe("Phase 2: Route-Level Transactional Persistence", () => {
    const adminUser = {
        id: "admin-1",
        name: "Admin One",
        email: "admin1@aformix.com",
        role: "ADMIN" as const,
        isBlogWriter: true,
    };

    const writerUser = {
        id: "writer-1",
        name: "Writer One",
        email: "writer1@aformix.com",
        role: "USER" as const,
        isBlogWriter: true,
    };

    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe("PATCH /api/posts/[id]/status", () => {
        it("atomically persists post status transition to PENDING_REVIEW, in-app notification, and email outbox", async () => {
            (auth as any).mockResolvedValue({ user: writerUser });
            (prisma.user.findUnique as any).mockResolvedValue(writerUser);

            const initialPost = {
                id: "post-101",
                title: "Atomic Outbox Architecture",
                slug: "atomic-outbox-architecture",
                status: "DRAFT",
                authorId: "writer-1",
                deletedAt: null,
                submittedAt: null,
            };

            (prisma.post.findUnique as any).mockResolvedValue(initialPost);

            const updatedPostRecord = {
                ...initialPost,
                status: "PENDING_REVIEW",
                submittedAt: new Date("2026-10-24T12:00:00Z"),
            };

            // Transaction client mock
            const txNotificationCreate = vi.fn().mockResolvedValue({ id: "notif-101" });
            const txDeliveryCreate = vi.fn().mockResolvedValue({ id: "del-101" });
            const txPostUpdateMany = vi.fn().mockResolvedValue({ count: 1 });
            const txPostFindUnique = vi.fn().mockResolvedValue(updatedPostRecord);
            const txUserFindMany = vi.fn().mockResolvedValue([
                {
                    id: "admin-reviewer",
                    name: "Reviewer Admin",
                    email: "reviewer@aformix.com",
                    notificationPreference: { emailNotifications: true },
                    settings: { emailNotifications: true },
                },
            ]);

            const mockTx = {
                post: {
                    updateMany: txPostUpdateMany,
                    findUnique: txPostFindUnique,
                },
                user: {
                    findMany: txUserFindMany,
                },
                notification: {
                    create: txNotificationCreate,
                },
                notificationDelivery: {
                    create: txDeliveryCreate,
                },
            };

            // $transaction executes the callback with mockTx
            (prisma.$transaction as any).mockImplementation(async (callback: any) => {
                return callback(mockTx);
            });

            const req = new NextRequest("http://localhost:3000/api/posts/post-101/status", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: "PENDING_REVIEW" }),
            });

            const res = await updatePostStatus(req, {
                params: Promise.resolve({ id: "post-101" }),
            });

            expect(res.status).toBe(200);
            const data = await res.json();
            expect(data.success).toBe(true);
            expect(data.post.status).toBe("PENDING_REVIEW");

            // Verifies $transaction was invoked
            expect(prisma.$transaction).toHaveBeenCalled();

            // Verifies post status update and notifications happened on the same transaction client
            expect(txPostUpdateMany).toHaveBeenCalledWith({
                where: {
                    id: "post-101",
                    status: "DRAFT",
                    deletedAt: null,
                },
                data: expect.objectContaining({
                    status: "PENDING_REVIEW",
                }),
            });

            expect(txNotificationCreate).toHaveBeenCalledWith({
                data: expect.objectContaining({
                    userId: "admin-reviewer",
                    type: NotificationType.BLOG_SUBMISSION,
                    link: "/workspace/blog/edit/post-101",
                }),
            });

            expect(txDeliveryCreate).toHaveBeenCalledWith({
                data: expect.objectContaining({
                    eventType: NotificationType.BLOG_SUBMISSION,
                    recipientEmail: "reviewer@aformix.com",
                    status: DeliveryStatus.PENDING,
                }),
            });
        });

        it("aborts when post CAS update conflicts and leaves no orphaned notifications", async () => {
            (auth as any).mockResolvedValue({ user: writerUser });
            (prisma.user.findUnique as any).mockResolvedValue(writerUser);

            (prisma.post.findUnique as any).mockResolvedValue({
                id: "post-conflict",
                status: "DRAFT",
                authorId: "writer-1",
                deletedAt: null,
            });

            const txNotificationCreate = vi.fn();
            const txDeliveryCreate = vi.fn();
            const txPostUpdateMany = vi.fn().mockResolvedValue({ count: 0 }); // CAS conflict!

            const mockTx = {
                post: { updateMany: txPostUpdateMany, findUnique: vi.fn() },
                user: { findMany: vi.fn() },
                notification: { create: txNotificationCreate },
                notificationDelivery: { create: txDeliveryCreate },
            };

            (prisma.$transaction as any).mockImplementation(async (callback: any) => {
                return callback(mockTx);
            });

            const req = new NextRequest("http://localhost:3000/api/posts/post-conflict/status", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: "PENDING_REVIEW" }),
            });

            const res = await updatePostStatus(req, {
                params: Promise.resolve({ id: "post-conflict" }),
            });

            expect(res.status).toBe(409);
            const data = await res.json();
            expect(data.success).toBe(false);
            expect(data.message).toMatch(/conflict/i);

            // Notifications and outbox records were NOT created
            expect(txNotificationCreate).not.toHaveBeenCalled();
            expect(txDeliveryCreate).not.toHaveBeenCalled();
        });

        it("rolls back transaction when event persistence throws an unexpected error", async () => {
            (auth as any).mockResolvedValue({ user: writerUser });
            (prisma.user.findUnique as any).mockResolvedValue(writerUser);

            (prisma.post.findUnique as any).mockResolvedValue({
                id: "post-err",
                status: "DRAFT",
                authorId: "writer-1",
                deletedAt: null,
            });

            // Transaction simulation that throws
            (prisma.$transaction as any).mockRejectedValue(new Error("Database connection dropped"));

            const req = new NextRequest("http://localhost:3000/api/posts/post-err/status", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: "PENDING_REVIEW" }),
            });

            const res = await updatePostStatus(req, {
                params: Promise.resolve({ id: "post-err" }),
            });

            expect(res.status).toBe(500);
            const data = await res.json();
            expect(data.success).toBe(false);
            expect(data.message).toMatch(/something went wrong/i);
        });
    });

    describe("POST /api/products/[product]/reviews", () => {
        it("atomically persists product review, in-app notification, and outbox delivery record", async () => {
            (auth as any).mockResolvedValue({ user: writerUser });
            (prisma.productReview.findFirst as any).mockResolvedValue(null);

            const createdReview = {
                id: "rev-new-123",
                productId: "nymbo",
                authorName: "Writer One",
                rating: 5,
                title: "Impressive Tool",
                content: "Very satisfied with NYMBO performance.",
                status: "PENDING",
                createdAt: new Date("2026-10-24T12:00:00Z"),
            };

            const txReviewCreate = vi.fn().mockResolvedValue(createdReview);
            const txNotificationCreate = vi.fn().mockResolvedValue({ id: "notif-rev-1" });
            const txDeliveryCreate = vi.fn().mockResolvedValue({ id: "del-rev-1" });
            const txUserFindMany = vi.fn().mockResolvedValue([
                {
                    id: "admin-mod-1",
                    name: "Moderator",
                    email: "mod@aformix.com",
                    notificationPreference: { emailNotifications: true },
                    settings: { emailNotifications: true },
                },
            ]);

            const mockTx = {
                productReview: {
                    create: txReviewCreate,
                },
                user: {
                    findMany: txUserFindMany,
                },
                notification: {
                    create: txNotificationCreate,
                },
                notificationDelivery: {
                    create: txDeliveryCreate,
                },
            };

            (prisma.$transaction as any).mockImplementation(async (callback: any) => {
                return callback(mockTx);
            });

            const req = new NextRequest("http://localhost:3000/api/products/nymbo/reviews", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    rating: 5,
                    title: "Impressive Tool",
                    content: "Very satisfied with NYMBO performance.",
                }),
            });

            const res = await createReview(req, {
                params: Promise.resolve({ product: "nymbo" }),
            });

            expect(res.status).toBe(201);
            const data = await res.json();
            expect(data.review.id).toBe("rev-new-123");

            expect(prisma.$transaction).toHaveBeenCalled();
            expect(txReviewCreate).toHaveBeenCalled();

            expect(txNotificationCreate).toHaveBeenCalledWith({
                data: expect.objectContaining({
                    userId: "admin-mod-1",
                    eventId: "review_sub_rev-new-123",
                    type: NotificationType.PRODUCT_REVIEW_PENDING,
                    link: "/workspace/reviews",
                }),
            });

            expect(txDeliveryCreate).toHaveBeenCalledWith({
                data: expect.objectContaining({
                    eventId: "review_sub_rev-new-123",
                    eventType: NotificationType.PRODUCT_REVIEW_PENDING,
                    recipientEmail: "mod@aformix.com",
                    status: DeliveryStatus.PENDING,
                }),
            });
        });

        it("rolls back review creation when notification persistence in transaction fails", async () => {
            (auth as any).mockResolvedValue(null); // Guest
            (prisma.productReview.findFirst as any).mockResolvedValue(null);

            (prisma.$transaction as any).mockRejectedValue(new Error("Failed to write to notification tables"));

            const req = new NextRequest("http://localhost:3000/api/products/nymbo/reviews", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    rating: 5,
                    authorName: "Guest Reviewer",
                    content: "Great software and clean UX.",
                }),
            });

            const res = await createReview(req, {
                params: Promise.resolve({ product: "nymbo" }),
            });

            expect(res.status).toBe(500);
            const data = await res.json();
            expect(data.error).toMatch(/internal server error/i);
        });
    });
});
