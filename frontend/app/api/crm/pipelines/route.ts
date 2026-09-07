import { NextRequest, NextResponse } from "next/server";
import { pipelineSchema } from "@/lib/validations/deal";
import { getPipelines, createPipeline } from "@/lib/services/deal";
import { assertAdmin } from "@/lib/auth/authorization";

export async function GET() {
    const { error } = await assertAdmin();
    if (error) return error;

    try {
        const pipelines = await getPipelines();
        return NextResponse.json(pipelines);
    } catch (error) {
        console.error("GET /api/crm/pipelines error:", error);
        return NextResponse.json(
            { error: "Failed to fetch pipelines" },
            { status: 500 }
        );
    }
}

export async function POST(req: NextRequest) {
    const { error } = await assertAdmin();
    if (error) return error;

    try {
        const body = await req.json();
        const parsed = pipelineSchema.safeParse(body);

        if (!parsed.success) {
            return NextResponse.json(
                { error: "Validation failed", issues: parsed.error.flatten() },
                { status: 400 }
            );
        }

        const pipeline = await createPipeline(parsed.data);
        return NextResponse.json(pipeline, { status: 201 });
    } catch (error) {
        console.error("POST /api/crm/pipelines error:", error);
        return NextResponse.json(
            { error: "Failed to create pipeline" },
            { status: 500 }
        );
    }
}