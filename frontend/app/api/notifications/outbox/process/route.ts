import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { processNotificationOutbox } from "@/lib/services/domain-events";

/**
 * Constant-time comparison preventing timing attacks on secrets.
 * Safely compares unequal token lengths without leaking timing information.
 */
function safeCompareTokens(providedToken?: string | null, secret?: string | null): boolean {
    if (!providedToken || !secret) {
        return false;
    }
    const cleanProvided = providedToken.trim();
    const cleanSecret = secret.trim();
    if (!cleanProvided || !cleanSecret) {
        return false;
    }

    const providedBuf = Buffer.from(cleanProvided, "utf8");
    const secretBuf = Buffer.from(cleanSecret, "utf8");

    if (providedBuf.length !== secretBuf.length) {
        // Safe against timing attacks: execute dummy constant-time comparison on equal length buffers
        crypto.timingSafeEqual(providedBuf, providedBuf);
        return false;
    }

    return crypto.timingSafeEqual(providedBuf, secretBuf);
}

interface ProcessOptions {
    batchSize: number;
    forceRetry: boolean;
}

/**
 * Validates whether the incoming request is authorized via CRON_SECRET or an active administrator session.
 * Fails closed if CRON_SECRET is missing or empty when authenticating via token.
 */
async function isRequestAuthorized(request: NextRequest): Promise<boolean> {
    const authHeader = request.headers.get("authorization");
    const xCronSecret = request.headers.get("x-cron-secret");
    const cronSecret = process.env.CRON_SECRET;

    // 1. Validate Cron Secret if configured (fails closed when CRON_SECRET is missing or empty)
    if (cronSecret && cronSecret.trim().length > 0) {
        const token = authHeader?.startsWith("Bearer ")
            ? authHeader.slice(7).trim()
            : xCronSecret?.trim();

        if (token && safeCompareTokens(token, cronSecret)) {
            return true;
        }
    }

    // 2. Validate Administrator Session if not already authorized via cron secret
    const session = await auth();
    if (session?.user && session.user.role === "ADMIN") {
        return true;
    }

    return false;
}

/**
 * Shared executor for outbox processing after authorization and parameter validation.
 */
async function executeOutboxProcessing(options: ProcessOptions): Promise<NextResponse> {
    try {
        const result = await processNotificationOutbox(options);
        return NextResponse.json({
            success: true,
            ...result,
        });
    } catch (error) {
        console.error("Outbox processing endpoint error:", error);
        return NextResponse.json(
            {
                success: false,
                error: "Failed to process notification outbox.",
            },
            { status: 500 }
        );
    }
}

/**
 * GET /api/notifications/outbox/process
 * Protected outbox retry processor for scheduled cron runners (e.g. Vercel Cron, which strictly sends HTTP GET).
 */
export async function GET(request: NextRequest) {
    if (!(await isRequestAuthorized(request))) {
        return NextResponse.json(
            {
                success: false,
                error: "Unauthorized: Valid CRON_SECRET or administrator session required.",
            },
            { status: 401 }
        );
    }

    let batchSize = 20;
    let forceRetry = false;

    // Safe query-parameter parsing for GET requests
    const searchParams = request.nextUrl.searchParams;
    const batchSizeParam = searchParams.get("batchSize");
    const forceRetryParam = searchParams.get("forceRetry");

    if (batchSizeParam !== null) {
        const parsed = Number(batchSizeParam);
        if (!Number.isFinite(parsed) || Number.isNaN(parsed)) {
            return NextResponse.json(
                {
                    success: false,
                    error: "batchSize must be a valid number.",
                },
                { status: 400 }
            );
        }
        batchSize = Math.max(1, Math.min(50, Math.floor(parsed)));
    }

    if (forceRetryParam !== null) {
        forceRetry = forceRetryParam === "true" || forceRetryParam === "1";
    }

    return executeOutboxProcessing({ batchSize, forceRetry });
}

/**
 * POST /api/notifications/outbox/process
 * Protected outbox retry processor for manual admin trigger and HTTP POST callers.
 */
export async function POST(request: NextRequest) {
    if (!(await isRequestAuthorized(request))) {
        return NextResponse.json(
            {
                success: false,
                error: "Unauthorized: Valid CRON_SECRET or administrator session required.",
            },
            { status: 401 }
        );
    }

    let batchSize = 20;
    let forceRetry = false;

    const rawBodyText = await request.text().catch(() => "");

    if (rawBodyText.trim().length > 0) {
        let body: unknown;
        try {
            body = JSON.parse(rawBodyText);
        } catch {
            return NextResponse.json(
                {
                    success: false,
                    error: "Invalid JSON request payload.",
                },
                { status: 400 }
            );
        }

        if (!body || typeof body !== "object" || Array.isArray(body)) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Request body must be a JSON object.",
                },
                { status: 400 }
            );
        }

        const bodyObj = body as Record<string, unknown>;

        if ("batchSize" in bodyObj) {
            if (
                typeof bodyObj.batchSize !== "number" ||
                !Number.isFinite(bodyObj.batchSize) ||
                Number.isNaN(bodyObj.batchSize)
            ) {
                return NextResponse.json(
                    {
                        success: false,
                        error: "batchSize must be a valid number.",
                    },
                    { status: 400 }
                );
            }
            batchSize = Math.max(1, Math.min(50, Math.floor(bodyObj.batchSize)));
        }

        if ("forceRetry" in bodyObj) {
            if (typeof bodyObj.forceRetry !== "boolean") {
                return NextResponse.json(
                    {
                        success: false,
                        error: "forceRetry must be a boolean.",
                    },
                    { status: 400 }
                );
            }
            forceRetry = bodyObj.forceRetry;
        }
    }

    return executeOutboxProcessing({ batchSize, forceRetry });
}
