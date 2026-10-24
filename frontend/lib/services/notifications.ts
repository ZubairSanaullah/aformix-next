import { prisma } from "@/lib/prisma";
import {
    NotificationType,
    type Notification,
    type Prisma,
} from "@prisma/client";

export { NotificationType };
export type { Notification };

export interface CreateNotificationInput {
    userId: string;
    eventId?: string | null;
    type: NotificationType;
    title: string;
    message: string;
    link?: string | null;
    destinationPath?: string | null;
    metadata?: Prisma.InputJsonValue | null;
}

export interface GetNotificationsOptions {
    page?: number;
    limit?: number;
    unreadOnly?: boolean;
}

export interface PaginatedNotifications {
    notifications: Notification[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

export class NotificationError extends Error {
    statusCode: number;

    constructor(message: string, statusCode: number = 400) {
        super(message);
        this.name = "NotificationError";
        this.statusCode = statusCode;
    }
}

/**
 * Validates and normalizes internal navigation paths.
 * Enforces that internal links must start with '/' to avoid open redirects.
 * Strictly rejects protocol-relative paths ('//') and any path containing a backslash ('\')
 * to prevent WHATWG browser URL normalization bypasses (e.g. '/\evil.com').
 */
function sanitizeDestinationPath(path?: string | null): string | null {
    if (!path) return null;
    const trimmed = path.trim();
    if (!trimmed) return null;

    if (
        !trimmed.startsWith("/") ||
        trimmed.startsWith("//") ||
        trimmed.includes("\\")
    ) {
        throw new NotificationError(
            "Destination path must be a relative internal path starting with a single '/' and cannot contain backslashes.",
            400
        );
    }
    return trimmed;
}

/**
 * Creates a notification for a specific recipient.
 *
 * NOTE: Metadata stored on notifications is strictly informational (e.g. references to
 * resource IDs for UI display) and must NEVER be used to authorize or elevate permissions.
 */
export async function createNotification(
    data: CreateNotificationInput
): Promise<Notification> {
    if (!data.userId || typeof data.userId !== "string" || !data.userId.trim()) {
        throw new NotificationError("Recipient user ID is required.", 400);
    }

    if (!data.title || typeof data.title !== "string" || !data.title.trim()) {
        throw new NotificationError("Notification title is required.", 400);
    }

    if (!data.message || typeof data.message !== "string" || !data.message.trim()) {
        throw new NotificationError("Notification message is required.", 400);
    }

    const validTypes = Object.values(NotificationType);
    if (!validTypes.includes(data.type)) {
        throw new NotificationError(
            `Invalid notification type: ${data.type}. Expected one of: ${validTypes.join(", ")}`,
            400
        );
    }

    const title = data.title.trim();
    if (title.length > 255) {
        throw new NotificationError(
            "Notification title must not exceed 255 characters.",
            400
        );
    }

    const message = data.message.trim();
    if (message.length > 2000) {
        throw new NotificationError(
            "Notification message must not exceed 2000 characters.",
            400
        );
    }

    const link = sanitizeDestinationPath(data.link ?? data.destinationPath);

    return prisma.notification.create({
        data: {
            userId: data.userId.trim(),
            ...(data.eventId ? { eventId: data.eventId.trim() } : {}),
            type: data.type,
            title,
            message,
            link,
            metadata: data.metadata ?? undefined,
        },
    });
}

/**
 * Lists notifications for a specific authenticated user with validated pagination.
 * Scoped strictly to the provided userId.
 */
export async function getNotifications(
    userId: string,
    options: GetNotificationsOptions = {}
): Promise<PaginatedNotifications> {
    if (!userId || typeof userId !== "string" || !userId.trim()) {
        throw new NotificationError("User ID is required to fetch notifications.", 400);
    }

    const page = Math.max(1, Math.floor(Number(options.page) || 1));
    const rawLimit = Math.floor(Number(options.limit) || 20);
    const limit = Math.min(100, Math.max(1, rawLimit));

    const where: Prisma.NotificationWhereInput = {
        userId: userId.trim(),
        ...(options.unreadOnly ? { read: false } : {}),
    };

    const [notifications, total] = await prisma.$transaction([
        prisma.notification.findMany({
            where,
            orderBy: { createdAt: "desc" },
            skip: (page - 1) * limit,
            take: limit,
        }),
        prisma.notification.count({ where }),
    ]);

    return {
        notifications,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit) || (total === 0 ? 0 : 1),
        },
    };
}

/**
 * Counts unread notifications for a specific authenticated user.
 */
export async function getUnreadNotificationCount(userId: string): Promise<number> {
    if (!userId || typeof userId !== "string" || !userId.trim()) {
        return 0;
    }

    return prisma.notification.count({
        where: {
            userId: userId.trim(),
            read: false,
        },
    });
}

/**
 * Marks a single notification as read.
 * Guarantees that users can only mark their own notifications as read.
 * Uses atomic recipient-scoped update to prevent concurrency races.
 */
export async function markNotificationAsRead(
    userId: string,
    notificationId: string
): Promise<Notification> {
    if (!userId || typeof userId !== "string" || !userId.trim()) {
        throw new NotificationError("User ID is required.", 400);
    }

    if (!notificationId || typeof notificationId !== "string" || !notificationId.trim()) {
        throw new NotificationError("Notification ID is required.", 400);
    }

    const trimmedUserId = userId.trim();
    const trimmedId = notificationId.trim();

    // 1. Verify existence and ownership to preserve deliberate 404 and 403 semantics
    // without leaking notification contents to unauthorized users
    const notification = await prisma.notification.findUnique({
        where: { id: trimmedId },
    });

    if (!notification) {
        throw new NotificationError("Notification not found.", 404);
    }

    if (notification.userId !== trimmedUserId) {
        throw new NotificationError(
            "Unauthorized: Cannot modify another user's notification.",
            403
        );
    }

    if (notification.read) {
        return notification;
    }

    // 2. Perform atomic recipient-scoped update to eliminate TOCTOU races
    const now = new Date();
    const updateResult = await prisma.notification.updateMany({
        where: {
            id: trimmedId,
            userId: trimmedUserId,
            read: false,
        },
        data: {
            read: true,
            readAt: now,
        },
    });

    if (updateResult.count === 0) {
        // Concurrently marked as read by another request; retrieve current state
        const current = await prisma.notification.findUnique({
            where: { id: trimmedId },
        });
        return current ?? { ...notification, read: true, readAt: now };
    }

    return {
        ...notification,
        read: true,
        readAt: now,
    };
}

/**
 * Marks all notifications for a specific authenticated user as read.
 * Scoped strictly to the provided userId.
 */
export async function markAllNotificationsAsRead(
    userId: string
): Promise<{ count: number }> {
    if (!userId || typeof userId !== "string" || !userId.trim()) {
        throw new NotificationError("User ID is required.", 400);
    }

    const now = new Date();
    const result = await prisma.notification.updateMany({
        where: {
            userId: userId.trim(),
            read: false,
        },
        data: {
            read: true,
            readAt: now,
        },
    });

    return { count: result.count };
}

/**
 * Resolves user IDs for all active administrators in the workspace.
 */
export async function getAdminUserIds(): Promise<string[]> {
    const admins = await prisma.user.findMany({
        where: {
            role: "ADMIN",
        },
        select: {
            id: true,
        },
    });

    return admins.map((admin) => admin.id);
}

/**
 * Sends a notification to all workspace users with a specific role (e.g. "ADMIN").
 * Executes atomically across recipients inside a Prisma transaction.
 */
export async function createNotificationForRole(
    role: "ADMIN" | "USER",
    data: Omit<CreateNotificationInput, "userId">
): Promise<Notification[]> {
    const users = await prisma.user.findMany({
        where: { role },
        select: { id: true },
    });

    if (users.length === 0) {
        return [];
    }

    const link = sanitizeDestinationPath(data.link ?? data.destinationPath);
    const validTypes = Object.values(NotificationType);
    if (!validTypes.includes(data.type)) {
        throw new NotificationError(`Invalid notification type: ${data.type}`, 400);
    }

    const title = data.title.trim();
    const message = data.message.trim();

    return prisma.$transaction(
        users.map((user) =>
            prisma.notification.create({
                data: {
                    userId: user.id,
                    type: data.type,
                    title,
                    message,
                    link,
                    metadata: data.metadata ?? undefined,
                },
            })
        )
    );
}

/**
 * Convenience helper to notify all workspace administrators.
 */
export async function notifyAdmins(
    data: Omit<CreateNotificationInput, "userId">
): Promise<Notification[]> {
    return createNotificationForRole("ADMIN", data);
}
