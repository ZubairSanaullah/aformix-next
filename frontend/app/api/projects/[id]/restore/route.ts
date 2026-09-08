import { NextRequest, NextResponse } from "next/server";

import {
    assertAdmin,
    isAuthorizationError,
} from "@/lib/auth/authorization";
import { projectIdSchema } from "@/lib/validations/projects";
import { restoreProject } from "@/lib/services/projects";

interface RouteContext {
    params: Promise<{
        id: string;
    }>;
}

export async function POST(
    _request: NextRequest,
    context: RouteContext
) {
    try {
        const { user: admin, error } = await assertAdmin();
        if (error) return error;

        const { id } = await context.params;

        const parsedId = projectIdSchema.safeParse(id);

        if (!parsedId.success) {
            return NextResponse.json(
                {
                    error: "Invalid project ID.",
                    details: parsedId.error.flatten(),
                },
                {
                    status: 400,
                }
            );
        }

        const project = await restoreProject(parsedId.data, admin.id);

        return NextResponse.json(
            {
                project,
            },
            {
                status: 200,
            }
        );
    } catch (error) {
        if (isAuthorizationError(error)) {
            return NextResponse.json(
                {
                    error: error.message,
                },
                {
                    status: error.status,
                }
            );
        }

        if (error instanceof Error) {
            if (
                error.message === "Project not found." ||
                error.message === "Project is not deleted."
            ) {
                return NextResponse.json(
                    {
                        error: error.message,
                    },
                    {
                        status: 404,
                    }
                );
            }

            return NextResponse.json(
                {
                    error: error.message,
                },
                {
                    status: 400,
                }
            );
        }

        console.error("Restore project error:", error);

        return NextResponse.json(
            {
                error: "An unexpected error occurred.",
            },
            {
                status: 500,
            }
        );
    }
}
