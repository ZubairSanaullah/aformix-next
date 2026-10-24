import { NextResponse } from "next/server";
import { auth } from "@/auth";
import {
    getNotifications,
    markAllNotificationsAsRead,
    NotificationError,
} from "@/lib/services/notifications";

/**
 * GET /api/notifications
 * Lists the authenticated user's notifications with pagination and optional unreadOnly filter.
 */
export async function GET(request: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json(
                { error: "Authentication required." },
                { status: 401 }
            );
        }

        const { searchParams } = new URL(request.url);

        let page: number | undefined = undefined;
        if (searchParams.has("page")) {
            const rawPage = Number(searchParams.get("page"));
            if (!Number.isInteger(rawPage) || rawPage < 1) {
                return NextResponse.json(
                    { error: "Invalid 'page' parameter: must be a positive integer." },
                    { status: 400 }
                );
            }
            if (rawPage > 10000) {
                return NextResponse.json(
                    { error: "Invalid 'page' parameter: page exceeds maximum allowed limit of 10000." },
                    { status: 400 }
                );
            }
            page = rawPage;
        }

        let limit: number | undefined = undefined;
        if (searchParams.has("limit")) {
            const rawLimit = Number(searchParams.get("limit"));
            if (!Number.isInteger(rawLimit) || rawLimit < 1) {
                return NextResponse.json(
                    { error: "Invalid 'limit' parameter: must be a positive integer." },
                    { status: 400 }
                );
            }
            limit = rawLimit;
        }

        const unreadOnly =
            searchParams.get("unreadOnly") === "true" ||
            searchParams.get("unreadOnly") === "1";

        const result = await getNotifications(session.user.id, {
            page,
            limit,
            unreadOnly,
        });

        return NextResponse.json(result, {
            headers: {
                "Cache-Control": "private, no-store, max-age=0, must-revalidate",
            },
        });
    } catch (error) {
        if (error instanceof NotificationError) {
            return NextResponse.json(
                { error: error.message },
                { status: error.statusCode }
            );
        }

        console.error("GET /api/notifications error:", error);
        return NextResponse.json(
            { error: "Failed to fetch notifications." },
            { status: 500 }
        );
    }
}

/**
 * PATCH /api/notifications
 * Marks all notifications belonging to the authenticated user as read.
 */
export async function PATCH() {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json(
                { error: "Authentication required." },
                { status: 401 }
            );
        }

        const result = await markAllNotificationsAsRead(session.user.id);

        return NextResponse.json({
            count: result.count,
            message: "All notifications marked as read.",
        });
    } catch (error) {
        if (error instanceof NotificationError) {
            return NextResponse.json(
                { error: error.message },
                { status: error.statusCode }
            );
        }

        console.error("PATCH /api/notifications error:", error);
        return NextResponse.json(
            { error: "Failed to mark notifications as read." },
            { status: 500 }
        );
    }
}
