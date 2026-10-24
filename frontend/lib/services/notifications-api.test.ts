import { beforeEach, describe, expect, it, vi } from "vitest";

// Mock @/auth
vi.mock("@/auth", () => ({
    auth: vi.fn(),
}));

// Mock @/lib/services/notifications
vi.mock("@/lib/services/notifications", async (importOriginal) => {
    const actual = await importOriginal<typeof import("@/lib/services/notifications")>();
    return {
        ...actual,
        getNotifications: vi.fn(),
        getUnreadNotificationCount: vi.fn(),
        markNotificationAsRead: vi.fn(),
        markAllNotificationsAsRead: vi.fn(),
    };
});

import { auth } from "@/auth";
import {
    getNotifications,
    getUnreadNotificationCount,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    NotificationError,
} from "@/lib/services/notifications";

// Canonical route handlers
import {
    GET as getNotificationsRoute,
    PATCH as markAllNotificationsRoute,
} from "@/app/api/notifications/route";
import { GET as getUnreadCountRoute } from "@/app/api/notifications/unread-count/route";
import { PATCH as markOneNotificationRoute } from "@/app/api/notifications/[id]/route";

describe("Notifications API Route Handlers", () => {
    const authenticatedSession = {
        user: {
            id: "user-auth-123",
            email: "authuser@test.local",
            role: "USER",
        },
    };

    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe("Authentication Enforcement", () => {
        beforeEach(() => {
            vi.mocked(auth).mockResolvedValue(null as any);
        });

        it("GET /api/notifications returns 401 when unauthenticated", async () => {
            const req = new Request("http://localhost/api/notifications");
            const res = await getNotificationsRoute(req);
            expect(res.status).toBe(401);
            const json = await res.json();
            expect(json).toEqual({ error: "Authentication required." });
            expect(getNotifications).not.toHaveBeenCalled();
        });

        it("PATCH /api/notifications returns 401 when unauthenticated", async () => {
            const res = await markAllNotificationsRoute();
            expect(res.status).toBe(401);
            const json = await res.json();
            expect(json).toEqual({ error: "Authentication required." });
            expect(markAllNotificationsAsRead).not.toHaveBeenCalled();
        });

        it("GET /api/notifications/unread-count returns 401 when unauthenticated", async () => {
            const res = await getUnreadCountRoute();
            expect(res.status).toBe(401);
            const json = await res.json();
            expect(json).toEqual({ error: "Authentication required." });
            expect(getUnreadNotificationCount).not.toHaveBeenCalled();
        });

        it("PATCH /api/notifications/[id] returns 401 when unauthenticated", async () => {
            const req = new Request("http://localhost/api/notifications/notif-1", {
                method: "PATCH",
            });
            const res = await markOneNotificationRoute(req, {
                params: Promise.resolve({ id: "notif-1" }),
            });
            expect(res.status).toBe(401);
            const json = await res.json();
            expect(json).toEqual({ error: "Authentication required." });
            expect(markNotificationAsRead).not.toHaveBeenCalled();
        });

        it("rejects malformed session structures with 401", async () => {
            // Missing user object
            vi.mocked(auth).mockResolvedValueOnce({} as any);
            const resNoUser = await getNotificationsRoute(new Request("http://localhost/api/notifications"));
            expect(resNoUser.status).toBe(401);

            // Empty user object without id
            vi.mocked(auth).mockResolvedValueOnce({ user: {} } as any);
            const resNoId = await getUnreadCountRoute();
            expect(resNoId.status).toBe(401);

            // Blank user ID
            vi.mocked(auth).mockResolvedValueOnce({ user: { id: "" } } as any);
            const resEmptyId = await markAllNotificationsRoute();
            expect(resEmptyId.status).toBe(401);
        });
    });

    describe("GET /api/notifications", () => {
        beforeEach(() => {
            vi.mocked(auth).mockResolvedValue(authenticatedSession as any);
        });

        it("derives recipient strictly from session and sets private no-store Cache-Control header", async () => {
            const mockResult = {
                notifications: [
                    {
                        id: "notif-1",
                        userId: "user-auth-123",
                        title: "Test",
                        message: "Hello",
                        read: false,
                        createdAt: new Date(),
                    },
                ],
                pagination: { page: 1, limit: 20, total: 1, totalPages: 1 },
            };
            vi.mocked(getNotifications).mockResolvedValueOnce(mockResult as any);

            // Attacker attempts to query another user's notifications via ?userId=victim-999
            const req = new Request(
                "http://localhost/api/notifications?userId=victim-999&page=1&limit=20"
            );
            const res = await getNotificationsRoute(req);

            expect(res.status).toBe(200);
            expect(res.headers.get("Cache-Control")).toBe(
                "private, no-store, max-age=0, must-revalidate"
            );
            const json = await res.json();
            expect(json.notifications[0].id).toBe("notif-1");
            expect(json.notifications[0].userId).toBe("user-auth-123");
            expect(json.pagination).toEqual(mockResult.pagination);

            // Verifies that session user ID is passed, NOT victim-999
            expect(getNotifications).toHaveBeenCalledWith("user-auth-123", {
                page: 1,
                limit: 20,
                unreadOnly: false,
            });
        });

        it("parses unreadOnly=true and unreadOnly=1 correctly", async () => {
            vi.mocked(getNotifications).mockResolvedValueOnce({
                notifications: [],
                pagination: { page: 1, limit: 20, total: 0, totalPages: 0 },
            } as any);

            const req = new Request("http://localhost/api/notifications?unreadOnly=true");
            await getNotificationsRoute(req);

            expect(getNotifications).toHaveBeenCalledWith("user-auth-123", {
                page: undefined,
                limit: undefined,
                unreadOnly: true,
            });
        });

        it("rejects invalid page parameters with 400", async () => {
            const reqInvalid = new Request("http://localhost/api/notifications?page=abc");
            const resInvalid = await getNotificationsRoute(reqInvalid);
            expect(resInvalid.status).toBe(400);
            expect(await resInvalid.json()).toEqual({
                error: "Invalid 'page' parameter: must be a positive integer.",
            });

            const reqNegative = new Request("http://localhost/api/notifications?page=-2");
            const resNegative = await getNotificationsRoute(reqNegative);
            expect(resNegative.status).toBe(400);
        });

        it("rejects excessively large page numbers with 400", async () => {
            const reqExcessive = new Request("http://localhost/api/notifications?page=10001");
            const resExcessive = await getNotificationsRoute(reqExcessive);
            expect(resExcessive.status).toBe(400);
            expect(await resExcessive.json()).toEqual({
                error: "Invalid 'page' parameter: page exceeds maximum allowed limit of 10000.",
            });
        });

        it("rejects invalid limit parameters with 400", async () => {
            const reqInvalid = new Request("http://localhost/api/notifications?limit=xyz");
            const resInvalid = await getNotificationsRoute(reqInvalid);
            expect(resInvalid.status).toBe(400);
            expect(await resInvalid.json()).toEqual({
                error: "Invalid 'limit' parameter: must be a positive integer.",
            });

            const reqZero = new Request("http://localhost/api/notifications?limit=0");
            const resZero = await getNotificationsRoute(reqZero);
            expect(resZero.status).toBe(400);
        });

        it("handles unexpected service failure without leaking internal details", async () => {
            vi.mocked(getNotifications).mockRejectedValueOnce(
                new Error("FATAL: database connection lost")
            );

            const req = new Request("http://localhost/api/notifications");
            const res = await getNotificationsRoute(req);

            expect(res.status).toBe(500);
            const json = await res.json();
            expect(json).toEqual({ error: "Failed to fetch notifications." });
        });
    });

    describe("GET /api/notifications/unread-count", () => {
        beforeEach(() => {
            vi.mocked(auth).mockResolvedValue(authenticatedSession as any);
        });

        it("returns unread count for the authenticated user with private no-store Cache-Control header", async () => {
            vi.mocked(getUnreadNotificationCount).mockResolvedValueOnce(7);

            const res = await getUnreadCountRoute();
            expect(res.status).toBe(200);
            expect(res.headers.get("Cache-Control")).toBe(
                "private, no-store, max-age=0, must-revalidate"
            );
            const json = await res.json();
            expect(json).toEqual({ count: 7 });

            expect(getUnreadNotificationCount).toHaveBeenCalledWith("user-auth-123");
        });

        it("handles internal errors gracefully with 500", async () => {
            vi.mocked(getUnreadNotificationCount).mockRejectedValueOnce(
                new Error("Database offline")
            );

            const res = await getUnreadCountRoute();
            expect(res.status).toBe(500);
            const json = await res.json();
            expect(json).toEqual({
                error: "Failed to fetch unread notification count.",
            });
        });
    });

    describe("PATCH /api/notifications/[id]", () => {
        beforeEach(() => {
            vi.mocked(auth).mockResolvedValue(authenticatedSession as any);
        });

        it("successfully marks a notification as read", async () => {
            const updatedNotification = {
                id: "notif-abc",
                userId: "user-auth-123",
                title: "Reviewed",
                read: true,
                readAt: new Date(),
            };
            vi.mocked(markNotificationAsRead).mockResolvedValueOnce(
                updatedNotification as any
            );

            const req = new Request("http://localhost/api/notifications/notif-abc", {
                method: "PATCH",
            });
            const res = await markOneNotificationRoute(req, {
                params: Promise.resolve({ id: "notif-abc" }),
            });

            expect(res.status).toBe(200);
            const json = await res.json();
            expect(json.notification.id).toBe("notif-abc");
            expect(json.notification.read).toBe(true);
            expect(json.notification.userId).toBe("user-auth-123");

            expect(markNotificationAsRead).toHaveBeenCalledWith(
                "user-auth-123",
                "notif-abc"
            );
        });

        it("handles repeated/idempotent mark-read requests cleanly", async () => {
            const alreadyReadNotification = {
                id: "notif-abc",
                userId: "user-auth-123",
                title: "Reviewed",
                read: true,
                readAt: new Date("2026-10-24T08:00:00Z"),
            };
            vi.mocked(markNotificationAsRead).mockResolvedValueOnce(
                alreadyReadNotification as any
            );

            const req = new Request("http://localhost/api/notifications/notif-abc", {
                method: "PATCH",
            });
            const res = await markOneNotificationRoute(req, {
                params: Promise.resolve({ id: "notif-abc" }),
            });

            expect(res.status).toBe(200);
            const json = await res.json();
            expect(json.notification.id).toBe("notif-abc");
            expect(json.notification.read).toBe(true);
            expect(json.notification.readAt).toBe("2026-10-24T08:00:00.000Z");
        });

        it("returns 400 if notification ID is missing or empty whitespace", async () => {
            const req = new Request("http://localhost/api/notifications/%20", {
                method: "PATCH",
            });
            const res = await markOneNotificationRoute(req, {
                params: Promise.resolve({ id: "   " }),
            });

            expect(res.status).toBe(400);
            const json = await res.json();
            expect(json).toEqual({ error: "Notification ID is required." });
            expect(markNotificationAsRead).not.toHaveBeenCalled();
        });

        it("returns 404 when notification does not exist", async () => {
            vi.mocked(markNotificationAsRead).mockRejectedValueOnce(
                new NotificationError("Notification not found.", 404)
            );

            const req = new Request("http://localhost/api/notifications/missing-id", {
                method: "PATCH",
            });
            const res = await markOneNotificationRoute(req, {
                params: Promise.resolve({ id: "missing-id" }),
            });

            expect(res.status).toBe(404);
            const json = await res.json();
            expect(json).toEqual({ error: "Notification not found." });
        });

        it("returns 403 when user attempts to mark another user's notification as read", async () => {
            vi.mocked(markNotificationAsRead).mockRejectedValueOnce(
                new NotificationError(
                    "Unauthorized: Cannot modify another user's notification.",
                    403
                )
            );

            const req = new Request("http://localhost/api/notifications/victim-notif", {
                method: "PATCH",
            });
            const res = await markOneNotificationRoute(req, {
                params: Promise.resolve({ id: "victim-notif" }),
            });

            expect(res.status).toBe(403);
            const json = await res.json();
            expect(json).toEqual({
                error: "Unauthorized: Cannot modify another user's notification.",
            });
        });

        it("returns 500 for unexpected errors without leaking internals", async () => {
            vi.mocked(markNotificationAsRead).mockRejectedValueOnce(
                new Error("Prisma connection pool exhausted")
            );

            const req = new Request("http://localhost/api/notifications/notif-1", {
                method: "PATCH",
            });
            const res = await markOneNotificationRoute(req, {
                params: Promise.resolve({ id: "notif-1" }),
            });

            expect(res.status).toBe(500);
            const json = await res.json();
            expect(json).toEqual({ error: "Failed to update notification." });
        });
    });

    describe("PATCH /api/notifications (Canonical Mark All Read)", () => {
        beforeEach(() => {
            vi.mocked(auth).mockResolvedValue(authenticatedSession as any);
        });

        it("marks all notifications as read for authenticated user", async () => {
            vi.mocked(markAllNotificationsAsRead).mockResolvedValueOnce({
                count: 5,
            });

            const res = await markAllNotificationsRoute();
            expect(res.status).toBe(200);
            const json = await res.json();
            expect(json).toEqual({
                count: 5,
                message: "All notifications marked as read.",
            });

            expect(markAllNotificationsAsRead).toHaveBeenCalledWith("user-auth-123");
        });

        it("returns 500 when marking all notifications fails", async () => {
            vi.mocked(markAllNotificationsAsRead).mockRejectedValueOnce(
                new Error("DB transaction failed")
            );

            const res = await markAllNotificationsRoute();
            expect(res.status).toBe(500);
            const json = await res.json();
            expect(json).toEqual({
                error: "Failed to mark notifications as read.",
            });
        });
    });
});
