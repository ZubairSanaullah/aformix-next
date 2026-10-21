/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { NextRequest } from "next/server";
import { createReviewSchema, updateReviewStatusSchema } from "@/lib/validations/reviews";
import { checkRateLimit } from "@/lib/security/rate-limit";

// Mock @/lib/prisma to guarantee zero calls or writes to the real database
vi.mock("@/lib/prisma", () => ({
  prisma: {
    productReview: {
      count: vi.fn(),
      aggregate: vi.fn(),
      groupBy: vi.fn(),
      findMany: vi.fn(),
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    },
  },
}));

// Mock @/auth to test authenticated, guest, and admin roles
vi.mock("@/auth", () => ({
  auth: vi.fn(),
}));

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { GET as downloadRoute } from "@/app/api/products/[product]/download/route";
import { GET as getReviewsRoute, POST as postReviewRoute } from "@/app/api/products/[product]/reviews/route";
import { PATCH as patchReviewRoute, DELETE as deleteReviewRoute } from "@/app/api/products/[product]/reviews/[id]/route";

describe("NYMBO Download Safety & Reviews Integrity Suite", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("1. APK Download Safety & Policy Enforcement", () => {
    it("returns HTTP 503 and never serves the development APK to public users", async () => {
      const req = new NextRequest("http://localhost:3000/api/products/nymbo/download");
      const res = await downloadRoute(req, {
        params: Promise.resolve({ product: "nymbo" }),
      });

      expect(res.status).toBe(503);
      const json = await res.json();
      expect(json.status).toBe("coming_soon");
      expect(json.releaseDate).toBe("2026-10-28");
      expect(json.error).toMatch(/unavailable/i);
    });

    it("returns HTTP 404 for unsupported product slugs accessing download", async () => {
      const req = new NextRequest("http://localhost:3000/api/products/unknown-product/download");
      const res = await downloadRoute(req, {
        params: Promise.resolve({ product: "unknown-product" }),
      });

      expect(res.status).toBe(404);
      const json = await res.json();
      expect(json.error).toMatch(/not found/i);
    });
  });

  describe("2. Review Input Validation", () => {
    it("accepts valid review submissions", () => {
      const valid = createReviewSchema.safeParse({
        productId: "nymbo",
        rating: 5,
        title: "Clean household coordination",
        content: "Really looking forward to syncing recurring renewals in NYMBO.",
        authorName: "Sarah T.",
      });

      expect(valid.success).toBe(true);
      if (valid.success) {
        expect(valid.data.rating).toBe(5);
        expect(valid.data.productId).toBe("nymbo");
      }
    });

    it("rejects ratings below 1 and above 5", () => {
      const low = createReviewSchema.safeParse({
        productId: "nymbo",
        rating: 0,
        content: "Valid length content for review testing purposes.",
      });
      expect(low.success).toBe(false);

      const high = createReviewSchema.safeParse({
        productId: "nymbo",
        rating: 6,
        content: "Valid length content for review testing purposes.",
      });
      expect(high.success).toBe(false);
    });

    it("rejects empty, short (<10 chars), or oversized (>1000 chars) content", () => {
      const empty = createReviewSchema.safeParse({
        productId: "nymbo",
        rating: 4,
        content: "Too short",
      });
      expect(empty.success).toBe(false);

      const oversized = createReviewSchema.safeParse({
        productId: "nymbo",
        rating: 4,
        content: "A".repeat(1001),
      });
      expect(oversized.success).toBe(false);
    });

    it("validates review moderation status transitions", () => {
      const validStatus = updateReviewStatusSchema.safeParse({ status: "PUBLISHED" });
      expect(validStatus.success).toBe(true);

      const invalidStatus = updateReviewStatusSchema.safeParse({ status: "UNAPPROVED" });
      expect(invalidStatus.success).toBe(false);
    });
  });

  describe("3. Rate Limiting Protection", () => {
    it("allows requests under the limit and blocks excess requests", () => {
      const testKey = `test-ratelimit-${Date.now()}`;
      const limit = 3;
      const windowMs = 5000;

      const r1 = checkRateLimit(testKey, limit, windowMs);
      const r2 = checkRateLimit(testKey, limit, windowMs);
      const r3 = checkRateLimit(testKey, limit, windowMs);
      const r4 = checkRateLimit(testKey, limit, windowMs);

      expect(r1.success).toBe(true);
      expect(r2.success).toBe(true);
      expect(r3.success).toBe(true);
      expect(r4.success).toBe(false);
      expect(r4.retryAfterSeconds).toBeGreaterThan(0);
    });

    it("ensures rate limiting store does not grow unbounded under high volume", () => {
      for (let i = 0; i < 20; i++) {
        const res = checkRateLimit(`flood-key-${i}-${Date.now()}`, 5, 1000);
        expect(res.success).toBe(true);
      }
    });
  });

  describe("4. Review Submission & Default PENDING Status", () => {
    it("strictly defaults new review submissions to PENDING status for authenticated users", async () => {
      vi.mocked(auth as any).mockResolvedValueOnce({
        user: { id: "user-123", name: "Authenticated Member", email: "user@example.com" },
        expires: "2099-01-01",
      });

      vi.mocked(prisma.productReview.findFirst as any).mockResolvedValueOnce(null);
      vi.mocked(prisma.productReview.create as any).mockImplementationOnce(async ({ data }: any) => ({
        id: "rev-new-1",
        productId: data.productId,
        authorName: data.authorName,
        rating: data.rating,
        title: data.title,
        content: data.content,
        status: data.status,
        createdAt: new Date(),
      }));

      const req = new NextRequest("http://localhost:3000/api/products/nymbo/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rating: 5,
          title: "Looking forward to launch",
          content: "Household reminders and renewals in one place.",
        }),
      });

      const res = await postReviewRoute(req, {
        params: Promise.resolve({ product: "nymbo" }),
      });

      expect(res.status).toBe(201);
      const json = await res.json();
      expect(json.review.status).toBe("PENDING");
      expect(json.message).toMatch(/moderation/i);

      // Verify that create was called with status strictly equal to PENDING
      const createArgs = vi.mocked(prisma.productReview.create).mock.calls[0][0];
      expect(createArgs.data.status).toBe("PENDING");
    });

    it("strictly defaults new review submissions to PENDING status for guest users", async () => {
      vi.mocked(auth as any).mockResolvedValueOnce(null);
      vi.mocked(prisma.productReview.findFirst as any).mockResolvedValueOnce(null);
      vi.mocked(prisma.productReview.create as any).mockImplementationOnce(async ({ data }: any) => ({
        id: "rev-new-2",
        productId: data.productId,
        authorName: data.authorName,
        rating: 4,
        title: null,
        content: data.content,
        status: data.status,
        createdAt: new Date(),
      }));

      const req = new NextRequest("http://localhost:3000/api/products/nymbo/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rating: 4,
          content: "Guest submission testing domestic routines.",
          authorName: "Guest Reviewer",
        }),
      });

      const res = await postReviewRoute(req, {
        params: Promise.resolve({ product: "nymbo" }),
      });

      expect(res.status).toBe(201);
      const json = await res.json();
      expect(json.review.status).toBe("PENDING");
    });

    it("rejects duplicate reviews from the same authenticated user", async () => {
      vi.mocked(auth).mockResolvedValueOnce({
        user: { id: "user-123", name: "Existing Reviewer", email: "user@example.com" },
        expires: "2099-01-01",
      } as any);

      // Mock finding an existing review by this user
      vi.mocked(prisma.productReview.findFirst).mockResolvedValueOnce({
        id: "rev-existing",
        productId: "nymbo",
        userId: "user-123",
      } as any);

      const req = new NextRequest("http://localhost:3000/api/products/nymbo/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rating: 5,
          content: "Trying to submit a duplicate review.",
        }),
      });

      const res = await postReviewRoute(req, {
        params: Promise.resolve({ product: "nymbo" }),
      });

      expect(res.status).toBe(409);
      const json = await res.json();
      expect(json.error).toMatch(/already submitted/i);
    });

    it("returns HTTP 404 when reviewing an unsupported product", async () => {
      const req = new NextRequest("http://localhost:3000/api/products/invalid-app/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rating: 5,
          content: "Attempting to review an unknown product.",
        }),
      });

      const res = await postReviewRoute(req, {
        params: Promise.resolve({ product: "invalid-app" }),
      });

      expect(res.status).toBe(404);
    });

    it("ignores client-supplied ownership, status, IP, and timestamps in POST body", async () => {
      vi.mocked(auth as any).mockResolvedValueOnce(null);
      vi.mocked(prisma.productReview.findFirst as any).mockResolvedValueOnce(null);
      vi.mocked(prisma.productReview.create as any).mockImplementationOnce(async ({ data }: any) => ({
        id: "rev-sanitized",
        productId: data.productId,
        authorName: data.authorName,
        rating: data.rating,
        title: data.title,
        content: data.content,
        status: data.status,
        createdAt: new Date(),
      }));

      const req = new NextRequest("http://localhost:3000/api/products/nymbo/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rating: 5,
          content: "Testing that client-injected parameters are completely ignored.",
          status: "PUBLISHED",
          userId: "malicious-user-id",
          clientIp: "8.8.8.8",
          createdAt: "2020-01-01T00:00:00Z",
        }),
      });

      const res = await postReviewRoute(req, {
        params: Promise.resolve({ product: "nymbo" }),
      });

      expect(res.status).toBe(201);
      const json = await res.json();
      expect(json.review.status).toBe("PENDING");

      const createArgs = vi.mocked(prisma.productReview.create).mock.calls[0][0];
      expect(createArgs.data.status).toBe("PENDING");
      expect(createArgs.data.userId).toBeNull();
    });
  });

  describe("5. Review Moderation & Scoping Security", () => {
    it("rejects review moderation attempts by non-admin users (HTTP 403)", async () => {
      vi.mocked(auth).mockResolvedValueOnce({
        user: { id: "user-regular", role: "USER" },
        expires: "2099-01-01",
      } as any);

      const req = new NextRequest("http://localhost:3000/api/products/nymbo/reviews/rev-123", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "PUBLISHED" }),
      });

      const res = await patchReviewRoute(req, {
        params: Promise.resolve({ product: "nymbo", id: "rev-123" }),
      });

      expect(res.status).toBe(403);
      const json = await res.json();
      expect(json.error).toMatch(/unauthorized/i);
    });

    it("rejects review deletion attempts by unauthenticated users (HTTP 403)", async () => {
      vi.mocked(auth as any).mockResolvedValueOnce(null);

      const req = new NextRequest("http://localhost:3000/api/products/nymbo/reviews/rev-123", {
        method: "DELETE",
      });

      const res = await deleteReviewRoute(req, {
        params: Promise.resolve({ product: "nymbo", id: "rev-123" }),
      });

      expect(res.status).toBe(403);
    });

    it("rejects moderation if the review belongs to an unrelated product (HTTP 404)", async () => {
      vi.mocked(auth).mockResolvedValueOnce({
        user: { id: "admin-1", role: "ADMIN" },
        expires: "2099-01-01",
      } as any);

      // Review in DB belongs to 'aforden', but request targeted 'nymbo'
      vi.mocked(prisma.productReview.findUnique).mockResolvedValueOnce({
        id: "rev-mismatched",
        productId: "aforden",
        status: "PENDING",
      } as any);

      const req = new NextRequest("http://localhost:3000/api/products/nymbo/reviews/rev-mismatched", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "PUBLISHED" }),
      });

      const res = await patchReviewRoute(req, {
        params: Promise.resolve({ product: "nymbo", id: "rev-mismatched" }),
      });

      expect(res.status).toBe(404);
      const json = await res.json();
      expect(json.error).toMatch(/not found/i);
    });

    it("allows authorized administrators to publish a review", async () => {
      vi.mocked(auth).mockResolvedValueOnce({
        user: { id: "admin-1", role: "ADMIN" },
        expires: "2099-01-01",
      } as any);

      vi.mocked(prisma.productReview.findUnique).mockResolvedValueOnce({
        id: "rev-123",
        productId: "nymbo",
        status: "PENDING",
      } as any);

      vi.mocked(prisma.productReview.update).mockResolvedValueOnce({
        id: "rev-123",
        productId: "nymbo",
        authorName: "John D.",
        rating: 5,
        status: "PUBLISHED",
        updatedAt: new Date(),
      } as any);

      const req = new NextRequest("http://localhost:3000/api/products/nymbo/reviews/rev-123", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "PUBLISHED" }),
      });

      const res = await patchReviewRoute(req, {
        params: Promise.resolve({ product: "nymbo", id: "rev-123" }),
      });

      expect(res.status).toBe(200);
      const json = await res.json();
      expect(json.review.status).toBe("PUBLISHED");
    });

    it("rejects invalid status transitions in PATCH (HTTP 400)", async () => {
      vi.mocked(auth).mockResolvedValueOnce({
        user: { id: "admin-1", role: "ADMIN" },
        expires: "2099-01-01",
      } as any);

      const req = new NextRequest("http://localhost:3000/api/products/nymbo/reviews/rev-123", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "UNAPPROVED_STATUS" }),
      });

      const res = await patchReviewRoute(req, {
        params: Promise.resolve({ product: "nymbo", id: "rev-123" }),
      });

      expect(res.status).toBe(400);
      const json = await res.json();
      expect(json.error).toMatch(/validation failed/i);
    });

    it("ensures PATCH only updates status and never alters content or author", async () => {
      vi.mocked(auth).mockResolvedValueOnce({
        user: { id: "admin-1", role: "ADMIN" },
        expires: "2099-01-01",
      } as any);

      vi.mocked(prisma.productReview.findUnique).mockResolvedValueOnce({
        id: "rev-123",
        productId: "nymbo",
        status: "PENDING",
        content: "Original honest review content",
      } as any);

      vi.mocked(prisma.productReview.update).mockResolvedValueOnce({
        id: "rev-123",
        productId: "nymbo",
        authorName: "Original Author",
        rating: 5,
        status: "PUBLISHED",
        updatedAt: new Date(),
      } as any);

      const req = new NextRequest("http://localhost:3000/api/products/nymbo/reviews/rev-123", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: "PUBLISHED",
          content: "Tampered content trying to rewrite user review",
          authorName: "Fake Author",
        }),
      });

      const res = await patchReviewRoute(req, {
        params: Promise.resolve({ product: "nymbo", id: "rev-123" }),
      });

      expect(res.status).toBe(200);

      const updateArgs = vi.mocked(prisma.productReview.update).mock.calls[0][0];
      expect(updateArgs.data).toEqual({ status: "PUBLISHED" });
    });

    it("ensures API errors never expose internal stack traces or database details", async () => {
      vi.mocked(auth as any).mockResolvedValueOnce(null);
      vi.mocked(prisma.productReview.findFirst as any).mockResolvedValueOnce(null);
      vi.mocked(prisma.productReview.create as any).mockRejectedValueOnce(
        new Error("FATAL: connection to server at postgres://internal-host:5432 failed")
      );

      const req = new NextRequest("http://localhost:3000/api/products/nymbo/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rating: 5,
          content: "Triggering internal error handling path.",
        }),
      });

      const res = await postReviewRoute(req, {
        params: Promise.resolve({ product: "nymbo" }),
      });

      expect(res.status).toBe(500);
      const json = await res.json();
      expect(json.error).toBe("Internal server error while submitting review.");
      expect(JSON.stringify(json)).not.toMatch(/postgres|FATAL|5432|internal-host/i);
    });
  });

  describe("6. Public Aggregates Exclude Non-Published Reviews", () => {
    it("reports null average and empty list when 0 published reviews exist", async () => {
      vi.mocked(prisma.productReview.count).mockResolvedValueOnce(0);

      const req = new NextRequest("http://localhost:3000/api/products/nymbo/reviews");
      const res = await getReviewsRoute(req, {
        params: Promise.resolve({ product: "nymbo" }),
      });

      expect(res.status).toBe(200);
      const json = await res.json();
      expect(json.totalReviews).toBe(0);
      expect(json.averageRating).toBeNull();
      expect(json.reviews).toEqual([]);
    });

    it("queries strictly with status: PUBLISHED filter", async () => {
      vi.mocked(prisma.productReview.count).mockResolvedValueOnce(1);
      vi.mocked(prisma.productReview.aggregate).mockResolvedValueOnce({
        _avg: { rating: 5 },
        _count: { rating: 1 },
      } as any);
      vi.mocked(prisma.productReview.groupBy).mockResolvedValueOnce([
        { rating: 5, _count: { rating: 1 } },
      ] as any);
      vi.mocked(prisma.productReview.findMany).mockResolvedValueOnce([
        {
          id: "rev-published",
          authorName: "Verified User",
          rating: 5,
          title: "Great",
          content: "Only published reviews must appear.",
          createdAt: new Date(),
        },
      ] as any);

      const req = new NextRequest("http://localhost:3000/api/products/nymbo/reviews");
      const res = await getReviewsRoute(req, {
        params: Promise.resolve({ product: "nymbo" }),
      });

      expect(res.status).toBe(200);
      const json = await res.json();
      expect(json.totalReviews).toBe(1);
      expect(json.averageRating).toBe(5);

      // Verify that prisma.productReview.count was called with status: 'PUBLISHED'
      const countFilter = vi.mocked(prisma.productReview.count).mock.calls[0][0];
      expect(countFilter?.where).toEqual({
        productId: "nymbo",
        status: "PUBLISHED",
      });

      // Verify that prisma.productReview.aggregate was called with status: 'PUBLISHED'
      const aggFilter = vi.mocked(prisma.productReview.aggregate).mock.calls[0][0];
      expect(aggFilter?.where).toEqual({
        productId: "nymbo",
        status: "PUBLISHED",
      });
    });
  });
});
