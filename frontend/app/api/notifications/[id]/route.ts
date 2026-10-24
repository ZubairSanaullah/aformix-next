import { NextResponse } from "next/server";
import { auth } from "@/auth";
import {
    markNotificationAsRead,
    NotificationError,
} from "@/lib/services/notifications";

interface RouteContext {
    params: Promise<{
        id: string;
    }>;
}

/**
 * PATCH /api/notifications/[id]
 * Marks a specific notification belonging to the authenticated user as read.
 */
export async function PATCH(
    _request: Request,
    { params }: RouteContext
) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json(
                { error: "Authentication required." },
                { status: 401 }
            );
        }

        const { id } = await params;
        if (!id || typeof id !== "string" || !id.trim()) {
            return NextResponse.json(
                { error: "Notification ID is required." },
                { status: 400 }
            );
        }

        const notification = await markNotificationAsRead(
            session.user.id,
            id.trim()
        );

        return NextResponse.json({ notification });
    } catch (error) {
        if (error instanceof NotificationError) {
            return NextResponse.json(
                { error: error.message },
                { status: error.statusCode }
            );
        }

        console.error("PATCH /api/notifications/[id] error:", error);
        return NextResponse.json(
            { error: "Failed to update notification." },
            { status: 500 }
        );
    }
}
