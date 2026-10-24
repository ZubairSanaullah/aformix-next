import { NextResponse } from "next/server";
import { auth } from "@/auth";
import {
    getUnreadNotificationCount,
    NotificationError,
} from "@/lib/services/notifications";

/**
 * GET /api/notifications/unread-count
 * Returns the unread notification count for the authenticated user.
 */
export async function GET() {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json(
                { error: "Authentication required." },
                { status: 401 }
            );
        }

        const count = await getUnreadNotificationCount(session.user.id);

        return NextResponse.json(
            { count },
            {
                headers: {
                    "Cache-Control": "private, no-store, max-age=0, must-revalidate",
                },
            }
        );
    } catch (error) {
        if (error instanceof NotificationError) {
            return NextResponse.json(
                { error: error.message },
                { status: error.statusCode }
            );
        }

        console.error("GET /api/notifications/unread-count error:", error);
        return NextResponse.json(
            { error: "Failed to fetch unread notification count." },
            { status: 500 }
        );
    }
}
