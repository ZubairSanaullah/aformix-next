import { NextResponse } from "next/server";
import { assertAdmin } from "@/lib/auth/authorization";
import { prisma } from "@/lib/prisma";

export async function DELETE() {
    try {
        const { error } = await assertAdmin();
        if (error) return error;

        // 3. Permanently delete all trashed posts
        await prisma.post.deleteMany({
            where: {
                deletedAt: {
                    not: null,
                },
            },
        });

        // 4. Success
        return NextResponse.json({
            success: true,
            message: "Trash emptied successfully.",
        });
    } catch (error) {
        console.error("[EMPTY_TRASH]", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to empty trash.",
            },
            {
                status: 500,
            }
        );
    }
}