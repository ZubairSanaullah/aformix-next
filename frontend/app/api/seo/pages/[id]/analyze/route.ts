import { NextResponse } from "next/server";

import { assertAdmin } from "@/lib/auth/authorization";
import { analyzeSEOPageById } from "@/lib/services/seo/analysis-service";

interface RouteContext {
    params: Promise<{
        id: string;
    }>;
}

export async function POST(
    _request: Request,
    context: RouteContext
) {
    try {
        const { error } = await assertAdmin();
        if (error) return error;

        const { id } = await context.params;
        const normalizedId = id?.trim();

        if (!normalizedId) {
            return NextResponse.json(
                {
                    error:
                        "SEO page ID is required.",
                },
                { status: 400 }
            );
        }

        const analysis =
            await analyzeSEOPageById(
                normalizedId
            );

        if (!analysis) {
            return NextResponse.json(
                {
                    error:
                        "SEO page configuration not found.",
                },
                { status: 404 }
            );
        }

        return NextResponse.json({
            data: analysis,
        });
    } catch (error) {
        console.error(
            "POST /api/seo/pages/[id]/analyze error:",
            error
        );

        return NextResponse.json(
            {
                error:
                    "Failed to analyze SEO page.",
            },
            { status: 500 }
        );
    }
}