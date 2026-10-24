import { beforeEach, describe, expect, it, vi } from "vitest";
import {
    NotificationType,
    NotificationError,
    createNotification,
    createNotificationForRole,
    getAdminUserIds,
    getNotifications,
    getUnreadNotificationCount,
    markAllNotificationsAsRead,
    markNotificationAsRead,
    notifyAdmins,
} from "./notifications";

// Mock Prisma
vi.mock("@/lib/prisma", () => ({
    prisma: {
        notification: {
            create: vi.fn(),
            findMany: vi.fn(),
            findUnique: vi.fn(),
            count: vi.fn(),
            update: vi.fn(),
            updateMany: vi.fn(),
        },
        user: {
            findMany: vi.fn(),
        },
        $transaction: vi.fn(async (arg) => {
            if (Array.isArray(arg)) {
                return Promise.all(arg);
            }
            if (typeof arg === "function") {
                return arg(prisma);
            }
            return arg;
        }),
    },
}));

import { prisma } from "@/lib/prisma";

describe("Notifications Service", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe("createNotification", () => {
        it("successfully creates a notification with valid payload", async () => {
            const mockNotification = {
                id: "notif-1",
                userId: "user-123",
                type: NotificationType.BLOG_SUBMISSION,
                title: "New Post Submitted",
                message: "A blog post has been submitted for review.",
                link: "/workspace/blog/edit/post-1",
                read: false,
                readAt: null,
                metadata: { postId: "post-1" },
                createdAt: new Date("2026-10-24T10:00:00Z"),
            };

            vi.mocked(prisma.notification.create).mockResolvedValueOnce(
                mockNotification as any
            );

            const result = await createNotification({
                userId: "user-123",
                type: NotificationType.BLOG_SUBMISSION,
                title: "  New Post Submitted  ",
                message: "  A blog post has been submitted for review.  ",
                destinationPath: "/workspace/blog/edit/post-1",
                metadata: { postId: "post-1" },
            });

            expect(prisma.notification.create).toHaveBeenCalledWith({
                data: {
                    userId: "user-123",
                    type: NotificationType.BLOG_SUBMISSION,
                    title: "New Post Submitted",
                    message: "A blog post has been submitted for review.",
                    link: "/workspace/blog/edit/post-1",
                    metadata: { postId: "post-1" },
                },
            });
            expect(result).toEqual(mockNotification);
        });

        it("validates required fields and throws NotificationError", async () => {
            await expect(
                createNotification({
                    userId: "",
                    type: NotificationType.SYSTEM,
                    title: "System Update",
                    message: "Maintenance scheduled.",
                })
            ).rejects.toThrow("Recipient user ID is required.");

            await expect(
                createNotification({
                    userId: "user-1",
                    type: NotificationType.SYSTEM,
                    title: "   ",
                    message: "Maintenance scheduled.",
                })
            ).rejects.toThrow("Notification title is required.");

            await expect(
                createNotification({
                    userId: "user-1",
                    type: NotificationType.SYSTEM,
                    title: "System Update",
                    message: "   ",
                })
            ).rejects.toThrow("Notification message is required.");

            await expect(
                createNotification({
                    userId: "user-1",
                    type: "INVALID_TYPE" as any,
                    title: "System Update",
                    message: "Valid message",
                })
            ).rejects.toThrow("Invalid notification type");
        });

        it("rejects open redirect, protocol-relative, and backslash bypass attempts", async () => {
            // Absolute external URL
            await expect(
                createNotification({
                    userId: "user-1",
                    type: NotificationType.SYSTEM,
                    title: "System Notice",
                    message: "Please check your profile.",
                    link: "https://evil.com",
                })
            ).rejects.toThrow("Destination path must be a relative internal path");

            // Protocol-relative external URL
            await expect(
                createNotification({
                    userId: "user-1",
                    type: NotificationType.SYSTEM,
                    title: "System Notice",
                    message: "Please check your profile.",
                    destinationPath: "//evil.com",
                })
            ).rejects.toThrow("Destination path must be a relative internal path");

            // WHATWG normalization bypass: /\evil.com
            await expect(
                createNotification({
                    userId: "user-1",
                    type: NotificationType.SYSTEM,
                    title: "System Notice",
                    message: "Please check your profile.",
                    link: "/\\evil.com",
                })
            ).rejects.toThrow("Destination path must be a relative internal path");

            // UNC / double backslash bypass: \\evil.com
            await expect(
                createNotification({
                    userId: "user-1",
                    type: NotificationType.SYSTEM,
                    title: "System Notice",
                    message: "Please check your profile.",
                    destinationPath: "\\\\evil.com",
                })
            ).rejects.toThrow("Destination path must be a relative internal path");
        });

        it("accepts valid internal routes such as /workspace/blog", async () => {
            const mockNotification = {
                id: "notif-valid",
                userId: "user-1",
                type: NotificationType.SYSTEM,
                title: "Internal Notice",
                message: "A blog update occurred.",
                link: "/workspace/blog",
                read: false,
                readAt: null,
                metadata: null,
                createdAt: new Date(),
            };

            vi.mocked(prisma.notification.create).mockResolvedValueOnce(mockNotification as any);

            const result = await createNotification({
                userId: "user-1",
                type: NotificationType.SYSTEM,
                title: "Internal Notice",
                message: "A blog update occurred.",
                destinationPath: "/workspace/blog",
            });

            expect(result.link).toBe("/workspace/blog");
            expect(prisma.notification.create).toHaveBeenCalledWith({
                data: expect.objectContaining({
                    link: "/workspace/blog",
                }),
            });
        });

        it("enforces maximum length boundaries on title and message", async () => {
            const longTitle = "a".repeat(256);
            await expect(
                createNotification({
                    userId: "user-1",
                    type: NotificationType.SYSTEM,
                    title: longTitle,
                    message: "Valid message",
                })
            ).rejects.toThrow("Notification title must not exceed 255 characters.");

            const longMessage = "m".repeat(2001);
            await expect(
                createNotification({
                    userId: "user-1",
                    type: NotificationType.SYSTEM,
                    title: "Valid Title",
                    message: longMessage,
                })
            ).rejects.toThrow("Notification message must not exceed 2000 characters.");
        });
    });

    describe("getNotifications", () => {
        it("returns paginated notifications scoped strictly to the authenticated user", async () => {
            const mockNotifications = [
                {
                    id: "notif-1",
                    userId: "user-456",
                    type: NotificationType.PRODUCT_REVIEW_PENDING,
                    title: "New Review",
                    message: "Review for NYMBO is pending moderation.",
                    link: "/workspace/reviews",
                    read: false,
                    readAt: null,
                    metadata: null,
                    createdAt: new Date("2026-10-24T10:00:00Z"),
                },
            ];

            vi.mocked(prisma.notification.findMany).mockResolvedValueOnce(
                mockNotifications as any
            );
            vi.mocked(prisma.notification.count).mockResolvedValueOnce(1);

            const result = await getNotifications("user-456", { page: 1, limit: 10 });

            expect(prisma.$transaction).toHaveBeenCalledTimes(1);
            expect(prisma.notification.findMany).toHaveBeenCalledWith({
                where: { userId: "user-456" },
                orderBy: { createdAt: "desc" },
                skip: 0,
                take: 10,
            });
            expect(prisma.notification.count).toHaveBeenCalledWith({
                where: { userId: "user-456" },
            });
            expect(result.pagination).toEqual({
                page: 1,
                limit: 10,
                total: 1,
                totalPages: 1,
            });
            expect(result.notifications).toEqual(mockNotifications);
        });

        it("clamps pagination boundaries properly", async () => {
            vi.mocked(prisma.notification.findMany).mockResolvedValueOnce([]);
            vi.mocked(prisma.notification.count).mockResolvedValueOnce(0);

            const result = await getNotifications("user-456", {
                page: -5,
                limit: 500,
            });

            expect(prisma.notification.findMany).toHaveBeenCalledWith({
                where: { userId: "user-456" },
                orderBy: { createdAt: "desc" },
                skip: 0,
                take: 100, // Clamped to max 100
            });
            expect(result.pagination.page).toBe(1);
            expect(result.pagination.limit).toBe(100);
            expect(result.pagination.totalPages).toBe(0);
        });

        it("filters by unreadOnly when requested", async () => {
            vi.mocked(prisma.notification.findMany).mockResolvedValueOnce([]);
            vi.mocked(prisma.notification.count).mockResolvedValueOnce(0);

            await getNotifications("user-456", { unreadOnly: true });

            expect(prisma.notification.findMany).toHaveBeenCalledWith({
                where: { userId: "user-456", read: false },
                orderBy: { createdAt: "desc" },
                skip: 0,
                take: 20,
            });
        });

        it("throws NotificationError if userId is missing", async () => {
            await expect(getNotifications("")).rejects.toThrow(
                "User ID is required to fetch notifications."
            );
        });
    });

    describe("getUnreadNotificationCount", () => {
        it("returns unread count scoped strictly to user and read: false", async () => {
            vi.mocked(prisma.notification.count).mockResolvedValueOnce(5);

            const count = await getUnreadNotificationCount("user-100");

            expect(prisma.notification.count).toHaveBeenCalledWith({
                where: {
                    userId: "user-100",
                    read: false,
                },
            });
            expect(count).toBe(5);
        });

        it("returns 0 for empty userId", async () => {
            const count = await getUnreadNotificationCount("");
            expect(count).toBe(0);
            expect(prisma.notification.count).not.toHaveBeenCalled();
        });
    });

    describe("markNotificationAsRead", () => {
        it("marks an unread notification as read for the authorized owner via atomic updateMany", async () => {
            const unreadNotif = {
                id: "notif-1",
                userId: "user-123",
                read: false,
                readAt: null,
            };

            vi.mocked(prisma.notification.findUnique).mockResolvedValueOnce(
                unreadNotif as any
            );
            vi.mocked(prisma.notification.updateMany).mockResolvedValueOnce({
                count: 1,
            });

            const result = await markNotificationAsRead("user-123", "notif-1");

            expect(prisma.notification.findUnique).toHaveBeenCalledWith({
                where: { id: "notif-1" },
            });
            expect(prisma.notification.updateMany).toHaveBeenCalledWith({
                where: {
                    id: "notif-1",
                    userId: "user-123",
                    read: false,
                },
                data: {
                    read: true,
                    readAt: expect.any(Date),
                },
            });
            expect(result.read).toBe(true);
            expect(result.readAt).toBeInstanceOf(Date);
        });

        it("handles concurrent mark-as-read when updateMany returns count 0 gracefully", async () => {
            const unreadNotif = {
                id: "notif-1",
                userId: "user-123",
                read: false,
                readAt: null,
            };
            const alreadyReadNotif = {
                id: "notif-1",
                userId: "user-123",
                read: true,
                readAt: new Date("2026-10-24T10:00:00Z"),
            };

            // First check sees unread
            vi.mocked(prisma.notification.findUnique).mockResolvedValueOnce(
                unreadNotif as any
            );
            // Race: another concurrent request updated it first
            vi.mocked(prisma.notification.updateMany).mockResolvedValueOnce({
                count: 0,
            });
            // Second check gets updated state
            vi.mocked(prisma.notification.findUnique).mockResolvedValueOnce(
                alreadyReadNotif as any
            );

            const result = await markNotificationAsRead("user-123", "notif-1");

            expect(result.read).toBe(true);
            expect(result).toEqual(alreadyReadNotif);
        });

        it("returns immediately without db update if already read", async () => {
            const alreadyReadNotif = {
                id: "notif-1",
                userId: "user-123",
                read: true,
                readAt: new Date("2026-10-24T08:00:00Z"),
            };

            vi.mocked(prisma.notification.findUnique).mockResolvedValueOnce(
                alreadyReadNotif as any
            );

            const result = await markNotificationAsRead("user-123", "notif-1");

            expect(prisma.notification.update).not.toHaveBeenCalled();
            expect(result).toEqual(alreadyReadNotif);
        });

        it("throws 404 when notification does not exist", async () => {
            vi.mocked(prisma.notification.findUnique).mockResolvedValueOnce(null);

            await expect(
                markNotificationAsRead("user-123", "missing-id")
            ).rejects.toThrow("Notification not found.");
        });

        it("throws 403 when user attempts to mark another user's notification as read", async () => {
            const foreignNotif = {
                id: "notif-victim",
                userId: "user-victim",
                read: false,
                readAt: null,
            };

            vi.mocked(prisma.notification.findUnique).mockResolvedValueOnce(
                foreignNotif as any
            );

            await expect(
                markNotificationAsRead("user-attacker", "notif-victim")
            ).rejects.toThrow(
                "Unauthorized: Cannot modify another user's notification."
            );
            expect(prisma.notification.update).not.toHaveBeenCalled();
        });

        it("validates input arguments", async () => {
            await expect(markNotificationAsRead("", "notif-1")).rejects.toThrow(
                "User ID is required."
            );
            await expect(markNotificationAsRead("user-1", "")).rejects.toThrow(
                "Notification ID is required."
            );
        });
    });

    describe("markAllNotificationsAsRead", () => {
        it("marks all unread notifications for a user as read", async () => {
            vi.mocked(prisma.notification.updateMany).mockResolvedValueOnce({
                count: 4,
            });

            const result = await markAllNotificationsAsRead("user-789");

            expect(prisma.notification.updateMany).toHaveBeenCalledWith({
                where: {
                    userId: "user-789",
                    read: false,
                },
                data: {
                    read: true,
                    readAt: expect.any(Date),
                },
            });
            expect(result).toEqual({ count: 4 });
        });

        it("rejects empty userId", async () => {
            await expect(markAllNotificationsAsRead("")).rejects.toThrow(
                "User ID is required."
            );
        });
    });

    describe("Role-based Notification Helpers", () => {
        it("getAdminUserIds queries users with role ADMIN", async () => {
            vi.mocked(prisma.user.findMany).mockResolvedValueOnce([
                { id: "admin-1" },
                { id: "admin-2" },
            ] as any);

            const adminIds = await getAdminUserIds();

            expect(prisma.user.findMany).toHaveBeenCalledWith({
                where: { role: "ADMIN" },
                select: { id: true },
            });
            expect(adminIds).toEqual(["admin-1", "admin-2"]);
        });

        it("createNotificationForRole sends notifications to all users with specified role in a transaction", async () => {
            vi.mocked(prisma.user.findMany).mockResolvedValueOnce([
                { id: "admin-1" },
                { id: "admin-2" },
            ] as any);

            (prisma.notification.create as any).mockImplementation(
                ({ data }: any) =>
                    Promise.resolve({
                        id: `notif-${data.userId}`,
                        ...data,
                        read: false,
                        readAt: null,
                        createdAt: new Date(),
                    })
            );

            const results = await createNotificationForRole("ADMIN", {
                type: NotificationType.PRODUCT_REVIEW_PENDING,
                title: "New Review Moderation Required",
                message: "A new review for NYMBO has been submitted.",
                destinationPath: "/workspace/reviews?product=nymbo",
                metadata: { reviewId: "rev-123" },
            });

            expect(prisma.user.findMany).toHaveBeenCalledWith({
                where: { role: "ADMIN" },
                select: { id: true },
            });
            expect(prisma.$transaction).toHaveBeenCalledTimes(1);
            expect(results).toHaveLength(2);
            expect(results[0].userId).toBe("admin-1");
            expect(results[1].userId).toBe("admin-2");
        });

        it("returns empty array if no users exist for the specified role", async () => {
            vi.mocked(prisma.user.findMany).mockResolvedValueOnce([]);

            const results = await createNotificationForRole("ADMIN", {
                type: NotificationType.BLOG_SUBMISSION,
                title: "Post submitted",
                message: "Post submitted",
            });

            expect(results).toEqual([]);
            expect(prisma.notification.create).not.toHaveBeenCalled();
        });

        it("notifyAdmins delegates to createNotificationForRole with ADMIN", async () => {
            vi.mocked(prisma.user.findMany).mockResolvedValueOnce([{ id: "admin-1" }] as any);
            vi.mocked(prisma.notification.create).mockResolvedValueOnce({
                id: "notif-admin-1",
                userId: "admin-1",
            } as any);

            const results = await notifyAdmins({
                type: NotificationType.BLOG_SUBMISSION,
                title: "New Article Pending Review",
                message: "An article is awaiting review.",
            });

            expect(prisma.user.findMany).toHaveBeenCalledWith({
                where: { role: "ADMIN" },
                select: { id: true },
            });
            expect(results).toHaveLength(1);
        });
    });
});
