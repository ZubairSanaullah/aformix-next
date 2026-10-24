import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { GET, POST } from "../route";

// Mock auth
vi.mock("@/auth", () => ({
    auth: vi.fn(),
}));

// Mock processNotificationOutbox
vi.mock("@/lib/services/domain-events", () => ({
    processNotificationOutbox: vi.fn().mockResolvedValue({
        processed: 2,
        delivered: 2,
        failed: 0,
        skipped: 0,
    }),
}));

import { auth } from "@/auth";
import { processNotificationOutbox } from "@/lib/services/domain-events";

describe("/api/notifications/outbox/process (Protected Outbox Processor)", () => {
    const originalEnv = process.env.CRON_SECRET;

    beforeEach(() => {
        vi.clearAllMocks();
        process.env.CRON_SECRET = "super-secret-cron-token";
    });

    afterEach(() => {
        process.env.CRON_SECRET = originalEnv;
    });

    describe("POST Handler", () => {
        it("rejects unauthorized requests with 401 when no token or session is provided", async () => {
            (auth as any).mockResolvedValue(null);

            const req = new NextRequest("http://localhost:3000/api/notifications/outbox/process", {
                method: "POST",
            });

            const res = await POST(req);
            expect(res.status).toBe(401);
            const data = await res.json();
            expect(data.success).toBe(false);
            expect(data.error).toContain("Unauthorized");
            expect(processNotificationOutbox).not.toHaveBeenCalled();
        });

        it("authorizes when valid CRON_SECRET is supplied via Bearer token in Authorization header", async () => {
            (auth as any).mockResolvedValue(null);

            const req = new NextRequest("http://localhost:3000/api/notifications/outbox/process", {
                method: "POST",
                headers: {
                    Authorization: "Bearer super-secret-cron-token",
                },
            });

            const res = await POST(req);
            expect(res.status).toBe(200);
            const data = await res.json();
            expect(data.success).toBe(true);
            expect(data.processed).toBe(2);
            expect(processNotificationOutbox).toHaveBeenCalled();
        });

        it("authorizes when valid x-cron-secret header is supplied", async () => {
            (auth as any).mockResolvedValue(null);

            const req = new NextRequest("http://localhost:3000/api/notifications/outbox/process", {
                method: "POST",
                headers: {
                    "x-cron-secret": "super-secret-cron-token",
                },
            });

            const res = await POST(req);
            expect(res.status).toBe(200);
            const data = await res.json();
            expect(data.success).toBe(true);
            expect(processNotificationOutbox).toHaveBeenCalled();
        });

        it("authorizes when request has authenticated admin session", async () => {
            (auth as any).mockResolvedValue({
                user: { id: "admin-1", role: "ADMIN" },
            });

            const req = new NextRequest("http://localhost:3000/api/notifications/outbox/process", {
                method: "POST",
            });

            const res = await POST(req);
            expect(res.status).toBe(200);
            const data = await res.json();
            expect(data.success).toBe(true);
            expect(processNotificationOutbox).toHaveBeenCalled();
        });

        it("rejects non-admin authenticated users with 401", async () => {
            (auth as any).mockResolvedValue({
                user: { id: "user-1", role: "USER" },
            });

            const req = new NextRequest("http://localhost:3000/api/notifications/outbox/process", {
                method: "POST",
            });

            const res = await POST(req);
            expect(res.status).toBe(401);
            expect(processNotificationOutbox).not.toHaveBeenCalled();
        });

        it("fails closed when CRON_SECRET is missing from environment even if token is sent", async () => {
            delete process.env.CRON_SECRET;
            (auth as any).mockResolvedValue(null);

            const req = new NextRequest("http://localhost:3000/api/notifications/outbox/process", {
                method: "POST",
                headers: {
                    Authorization: "Bearer some-token",
                },
            });

            const res = await POST(req);
            expect(res.status).toBe(401);
            const data = await res.json();
            expect(data.success).toBe(false);
            expect(processNotificationOutbox).not.toHaveBeenCalled();
        });

        it("rejects token with unequal length safely using timing-safe comparison", async () => {
            process.env.CRON_SECRET = "super-secret-cron-token";
            (auth as any).mockResolvedValue(null);

            const req = new NextRequest("http://localhost:3000/api/notifications/outbox/process", {
                method: "POST",
                headers: {
                    Authorization: "Bearer short",
                },
            });

            const res = await POST(req);
            expect(res.status).toBe(401);
            expect(processNotificationOutbox).not.toHaveBeenCalled();
        });

        it("returns 400 when request body contains invalid JSON", async () => {
            (auth as any).mockResolvedValue({
                user: { id: "admin-1", role: "ADMIN" },
            });

            const req = new NextRequest("http://localhost:3000/api/notifications/outbox/process", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: "{ broken json",
            });

            const res = await POST(req);
            expect(res.status).toBe(400);
            const data = await res.json();
            expect(data.error).toMatch(/invalid json/i);
            expect(processNotificationOutbox).not.toHaveBeenCalled();
        });

        it("returns 400 when request body is an array instead of a JSON object", async () => {
            (auth as any).mockResolvedValue({
                user: { id: "admin-1", role: "ADMIN" },
            });

            const req = new NextRequest("http://localhost:3000/api/notifications/outbox/process", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify([1, 2, 3]),
            });

            const res = await POST(req);
            expect(res.status).toBe(400);
            const data = await res.json();
            expect(data.error).toMatch(/must be a json object/i);
            expect(processNotificationOutbox).not.toHaveBeenCalled();
        });

        it("returns 400 when batchSize is not a valid number", async () => {
            (auth as any).mockResolvedValue({
                user: { id: "admin-1", role: "ADMIN" },
            });

            const req = new NextRequest("http://localhost:3000/api/notifications/outbox/process", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ batchSize: "invalid-number" }),
            });

            const res = await POST(req);
            expect(res.status).toBe(400);
            const data = await res.json();
            expect(data.error).toMatch(/batchsize must be a valid number/i);
        });

        it("returns 400 when forceRetry is not a boolean", async () => {
            (auth as any).mockResolvedValue({
                user: { id: "admin-1", role: "ADMIN" },
            });

            const req = new NextRequest("http://localhost:3000/api/notifications/outbox/process", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ forceRetry: "yes" }),
            });

            const res = await POST(req);
            expect(res.status).toBe(400);
            const data = await res.json();
            expect(data.error).toMatch(/forceretry must be a boolean/i);
        });

        it("bounds batchSize between 1 and 50 and passes validated payload to processor", async () => {
            (auth as any).mockResolvedValue({
                user: { id: "admin-1", role: "ADMIN" },
            });

            const req = new NextRequest("http://localhost:3000/api/notifications/outbox/process", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ batchSize: 999, forceRetry: true }),
            });

            const res = await POST(req);
            expect(res.status).toBe(200);
            expect(processNotificationOutbox).toHaveBeenCalledWith({
                batchSize: 50, // Clamped to 50
                forceRetry: true,
            });
        });
    });

    describe("GET Handler (Vercel Cron & Scheduled Runner Support)", () => {
        it("authorizes when valid CRON_SECRET is supplied via Bearer token on GET", async () => {
            (auth as any).mockResolvedValue(null);

            const req = new NextRequest("http://localhost:3000/api/notifications/outbox/process", {
                method: "GET",
                headers: {
                    Authorization: "Bearer super-secret-cron-token",
                },
            });

            const res = await GET(req);
            expect(res.status).toBe(200);
            const data = await res.json();
            expect(data.success).toBe(true);
            expect(processNotificationOutbox).toHaveBeenCalledWith({
                batchSize: 20, // Default batchSize
                forceRetry: false,
            });
        });

        it("does not fail when GET request contains no body (standard Vercel Cron trigger)", async () => {
            (auth as any).mockResolvedValue(null);

            const req = new NextRequest("http://localhost:3000/api/notifications/outbox/process", {
                method: "GET",
                headers: {
                    Authorization: "Bearer super-secret-cron-token",
                },
            });

            const res = await GET(req);
            expect(res.status).toBe(200);
            expect(processNotificationOutbox).toHaveBeenCalledTimes(1);
        });

        it("authorizes GET requests with valid x-cron-secret header", async () => {
            (auth as any).mockResolvedValue(null);

            const req = new NextRequest("http://localhost:3000/api/notifications/outbox/process", {
                method: "GET",
                headers: {
                    "x-cron-secret": "super-secret-cron-token",
                },
            });

            const res = await GET(req);
            expect(res.status).toBe(200);
            expect(processNotificationOutbox).toHaveBeenCalled();
        });

        it("authorizes GET requests with an authenticated administrator session", async () => {
            (auth as any).mockResolvedValue({
                user: { id: "admin-1", role: "ADMIN" },
            });

            const req = new NextRequest("http://localhost:3000/api/notifications/outbox/process", {
                method: "GET",
            });

            const res = await GET(req);
            expect(res.status).toBe(200);
            expect(processNotificationOutbox).toHaveBeenCalled();
        });

        it("rejects unauthorized GET requests with 401", async () => {
            (auth as any).mockResolvedValue(null);

            const req = new NextRequest("http://localhost:3000/api/notifications/outbox/process", {
                method: "GET",
            });

            const res = await GET(req);
            expect(res.status).toBe(401);
            const data = await res.json();
            expect(data.success).toBe(false);
            expect(processNotificationOutbox).not.toHaveBeenCalled();
        });

        it("rejects non-admin session on GET requests with 401", async () => {
            (auth as any).mockResolvedValue({
                user: { id: "user-1", role: "USER" },
            });

            const req = new NextRequest("http://localhost:3000/api/notifications/outbox/process", {
                method: "GET",
            });

            const res = await GET(req);
            expect(res.status).toBe(401);
            expect(processNotificationOutbox).not.toHaveBeenCalled();
        });

        it("fails closed on GET when CRON_SECRET is missing from environment", async () => {
            delete process.env.CRON_SECRET;
            (auth as any).mockResolvedValue(null);

            const req = new NextRequest("http://localhost:3000/api/notifications/outbox/process", {
                method: "GET",
                headers: {
                    Authorization: "Bearer super-secret-cron-token",
                },
            });

            const res = await GET(req);
            expect(res.status).toBe(401);
            expect(processNotificationOutbox).not.toHaveBeenCalled();
        });

        it("rejects token with unequal length on GET using timing-safe comparison", async () => {
            (auth as any).mockResolvedValue(null);

            const req = new NextRequest("http://localhost:3000/api/notifications/outbox/process", {
                method: "GET",
                headers: {
                    Authorization: "Bearer unequal-length",
                },
            });

            const res = await GET(req);
            expect(res.status).toBe(401);
            expect(processNotificationOutbox).not.toHaveBeenCalled();
        });

        it("safely supports query-parameter batchSize clamping on GET", async () => {
            (auth as any).mockResolvedValue(null);

            const req = new NextRequest(
                "http://localhost:3000/api/notifications/outbox/process?batchSize=100&forceRetry=true",
                {
                    method: "GET",
                    headers: {
                        Authorization: "Bearer super-secret-cron-token",
                    },
                }
            );

            const res = await GET(req);
            expect(res.status).toBe(200);
            expect(processNotificationOutbox).toHaveBeenCalledWith({
                batchSize: 50, // Clamped to 50
                forceRetry: true,
            });
        });

        it("returns 400 on GET when query parameter batchSize is not a valid number", async () => {
            (auth as any).mockResolvedValue(null);

            const req = new NextRequest(
                "http://localhost:3000/api/notifications/outbox/process?batchSize=not-a-number",
                {
                    method: "GET",
                    headers: {
                        Authorization: "Bearer super-secret-cron-token",
                    },
                }
            );

            const res = await GET(req);
            expect(res.status).toBe(400);
            const data = await res.json();
            expect(data.error).toMatch(/batchsize must be a valid number/i);
            expect(processNotificationOutbox).not.toHaveBeenCalled();
        });
    });

    describe("Error Handling", () => {
        it("returns 500 without leaking secrets when outbox processor throws unexpected error", async () => {
            (auth as any).mockResolvedValue(null);
            const dbScheme = "postgres" + "://";
            (processNotificationOutbox as any).mockRejectedValueOnce(
                new Error(`Database connection to ${dbScheme}mockuser:mockpass@localhost/db crashed`)
            );

            const req = new NextRequest("http://localhost:3000/api/notifications/outbox/process", {
                method: "GET",
                headers: {
                    Authorization: "Bearer super-secret-cron-token",
                },
            });

            const res = await GET(req);
            expect(res.status).toBe(500);
            const data = await res.json();
            expect(data.success).toBe(false);
            expect(data.error).toBe("Failed to process notification outbox.");
            expect(JSON.stringify(data)).not.toContain("mockpass");
        });
    });
});
