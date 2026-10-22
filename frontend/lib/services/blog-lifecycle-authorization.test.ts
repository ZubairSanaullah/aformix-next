import { describe, it, expect, vi, beforeEach } from "vitest";
import { NextRequest } from "next/server";
import { Prisma } from "@prisma/client";

// Mock dependencies
vi.mock("@/auth", () => ({
    auth: vi.fn(),
}));

vi.mock("@/lib/prisma", () => ({
    prisma: {
        user: {
            findUnique: vi.fn(),
        },
        post: {
            create: vi.fn(),
            findFirst: vi.fn(),
            findUnique: vi.fn(),
            update: vi.fn(),
            updateMany: vi.fn(),
            delete: vi.fn(),
            deleteMany: vi.fn(),
        },
        postRevision: {
            create: vi.fn(),
            findFirst: vi.fn(),
            findUnique: vi.fn(),
            findMany: vi.fn(),
        },
        media: {
            create: vi.fn(),
            findUnique: vi.fn(),
            findMany: vi.fn(),
            count: vi.fn(),
            update: vi.fn(),
        },
        folder: {
            findUnique: vi.fn(),
            upsert: vi.fn(),
        },
        category: {
            findUnique: vi.fn(),
        },
        tag: {
            findMany: vi.fn(),
        },
        $transaction: vi.fn(async (callbackOrPromises) => {
            if (Array.isArray(callbackOrPromises)) {
                return Promise.all(callbackOrPromises);
            }
            return callbackOrPromises(prisma);
        }),
    },
}));

vi.mock("@/lib/supabase-admin", () => ({
    supabaseAdmin: {
        storage: {
            from: vi.fn(() => ({
                upload: vi.fn().mockResolvedValue({ data: {}, error: null }),
                getPublicUrl: vi.fn().mockReturnValue({ data: { publicUrl: "https://example.com/test.png" } }),
                remove: vi.fn().mockResolvedValue({ data: {}, error: null }),
            })),
        },
    },
}));

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

// Post routes
import { POST as createPost } from "@/app/api/posts/route";
import {
    GET as getPost,
    PATCH as patchPost,
    DELETE as deletePost,
} from "@/app/api/posts/[id]/route";
import { PATCH as updateStatus } from "@/app/api/posts/[id]/status/route";
import { PATCH as autosavePost } from "@/app/api/posts/[id]/autosave/route";
import { GET as listRevisions } from "@/app/api/posts/[id]/revisions/route";
import { GET as getRevision } from "@/app/api/posts/[id]/revisions/[revisionId]/route";
import { PATCH as restoreRevision } from "@/app/api/posts/[id]/revisions/[revisionId]/restore/route";
import { PATCH as restorePost } from "@/app/api/posts/[id]/restore/route";
import { DELETE as permanentDeletePost } from "@/app/api/posts/[id]/permanent/route";
import { POST as bulkAction } from "@/app/api/posts/bulk/route";

// Media routes
import { GET as listMedia } from "@/app/api/media/route";
import { POST as uploadMedia } from "@/app/api/media/upload/route";
import {
    GET as getMedia,
    PATCH as patchMedia,
    DELETE as deleteMedia,
} from "@/app/api/media/[id]/route";

describe("Phase 2 — Blog Publishing: API Authorization and Lifecycle Security", () => {
    const ordinaryUser = {
        id: "user-ordinary-1",
        name: "Ordinary User",
        email: "ordinary@test.local",
        image: null,
        role: "USER" as const,
        isBlogWriter: false,
    };

    const writer1 = {
        id: "writer-user-1",
        name: "Writer One",
        email: "writer1@test.local",
        image: null,
        role: "USER" as const,
        isBlogWriter: true,
    };

    const writer2 = {
        id: "writer-user-2",
        name: "Writer Two",
        email: "writer2@test.local",
        image: null,
        role: "USER" as const,
        isBlogWriter: true,
    };

    const adminUser = {
        id: "admin-user-1",
        name: "Admin User",
        email: "admin@test.local",
        image: null,
        role: "ADMIN" as const,
        isBlogWriter: false,
    };

    const samplePost = {
        id: "post-100",
        title: "Test Post Title",
        slug: "test-post-title",
        excerpt: "This is a valid excerpt that exceeds twenty characters easily.",
        content: "This is the body content of the blog post and it comfortably satisfies the fifty character requirement.",
        featuredImage: null,
        status: "DRAFT",
        seoTitle: null,
        seoDescription: null,
        seoKeywords: null,
        readingTime: 2,
        categoryId: "cat-1",
        authorId: "writer-user-1",
        deletedAt: null,
        submittedAt: null,
        reviewedAt: null,
        reviewerId: null,
        rejectionReason: null,
    };

    const validCreatePayload = {
        title: "A Brand New Blog Post",
        excerpt: "A valid excerpt that exceeds twenty characters easily.",
        content: "Detailed body content of the blog post that easily exceeds the required length minimums.",
        categoryId: "cat-1",
        tagIds: ["tag-1"],
    };

    beforeEach(() => {
        vi.clearAllMocks();
        vi.mocked(prisma.user.findUnique).mockImplementation((async ({ where }: any) => {
            if (where?.id === ordinaryUser.id) return ordinaryUser as any;
            if (where?.id === writer1.id) return writer1 as any;
            if (where?.id === writer2.id) return writer2 as any;
            if (where?.id === adminUser.id) return adminUser as any;
            return null;
        }) as any);
        vi.mocked(prisma.post.updateMany).mockResolvedValue({ count: 1 } as any);
        vi.mocked(prisma.post.deleteMany).mockResolvedValue({ count: 1 } as any);
        vi.mocked(prisma.post.findFirst).mockResolvedValue(null);
    });

    // 1. Permanent deletion must be admin-only
    it("1. A writer cannot permanently delete a trashed post (403); an admin can (200)", async () => {
        const trashedPost = {
            ...samplePost,
            authorId: writer1.id,
            deletedAt: new Date(),
        };

        vi.mocked(prisma.post.findFirst).mockResolvedValue(trashedPost as any);
        vi.mocked(prisma.post.delete).mockResolvedValue(trashedPost as any);

        // Writer attempt -> 403 Forbidden
        vi.mocked(auth).mockResolvedValue({ user: writer1 } as any);
        const writerRes = await permanentDeletePost(
            new Request("http://localhost/api/posts/post-100/permanent", { method: "DELETE" }),
            { params: Promise.resolve({ id: "post-100" }) }
        );
        expect(writerRes.status).toBe(403);
        const writerData = await writerRes.json();
        expect(writerData.error || writerData.message).toContain("Administrator access required");

        // Admin attempt -> 200 OK
        vi.mocked(auth).mockResolvedValue({ user: adminUser } as any);
        const adminRes = await permanentDeletePost(
            new Request("http://localhost/api/posts/post-100/permanent", { method: "DELETE" }),
            { params: Promise.resolve({ id: "post-100" }) }
        );
        expect(adminRes.status).toBe(200);
        expect(prisma.post.delete).toHaveBeenCalledWith({
            where: {
                id: "post-100",
                deletedAt: {
                    not: null,
                },
            },
        });
    });

    // 2. Blog creation permissions
    it("2. An ordinary user without isBlogWriter cannot create a blog post (403), while blog writer can", async () => {
        vi.mocked(auth).mockResolvedValue({ user: ordinaryUser } as any);

        const res = await createPost(
            new Request("http://localhost/api/posts", {
                method: "POST",
                body: JSON.stringify(validCreatePayload),
            })
        );

        expect(res.status).toBe(403);
        const data = await res.json();
        expect(data.error || data.message).toContain("Blog writer access required");

        // Blog writer creates draft
        vi.mocked(auth).mockResolvedValue({ user: writer1 } as any);
        vi.mocked(prisma.category.findUnique).mockResolvedValue({ id: "cat-1", name: "Engineering" } as any);
        vi.mocked(prisma.tag.findMany).mockResolvedValue([{ id: "tag-1", name: "NextJS" }] as any);
        vi.mocked(prisma.post.findUnique).mockResolvedValue(null);

        let createdData: any = null;
        vi.mocked(prisma.post.create).mockImplementation((async ({ data }: any) => {
            createdData = data;
            return { id: "post-new-1", ...data } as any;
        }) as any);

        const createRes = await createPost(
            new Request("http://localhost/api/posts", {
                method: "POST",
                body: JSON.stringify(validCreatePayload),
            })
        );
        expect(createRes.status).toBe(201);
        expect(createdData.authorId).toBe(writer1.id);
        expect(createdData.status).toBe("DRAFT");
    });

    // 3. Writer cannot publish, archive, approve, or reject
    it("3. A writer cannot directly publish, archive, approve, or reject a post (403)", async () => {
        vi.mocked(auth).mockResolvedValue({ user: writer1 } as any);
        vi.mocked(prisma.post.findUnique).mockResolvedValue({
            ...samplePost,
            status: "DRAFT",
            authorId: writer1.id,
        } as any);

        for (const forbiddenStatus of ["PUBLISHED", "ARCHIVED", "CHANGES_REQUESTED", "REJECTED"]) {
            const res = await updateStatus(
                new Request("http://localhost/api/posts/post-100/status", {
                    method: "PATCH",
                    body: JSON.stringify({ status: forbiddenStatus, reason: "Valid reason for decision" }),
                }),
                { params: Promise.resolve({ id: "post-100" }) }
            );

            expect(res.status).toBe(403);
            const data = await res.json();
            expect(data.message || data.error).toContain("Blog writers cannot publish");
        }
    });

    // 4. Writer submission workflow and metadata reset
    it("4. A writer can submit an eligible post for review and review metadata is reset", async () => {
        vi.mocked(auth).mockResolvedValue({ user: writer1 } as any);
        vi.mocked(prisma.post.findUnique).mockResolvedValue({
            ...samplePost,
            status: "DRAFT",
            authorId: writer1.id,
            rejectionReason: "Previous rejection",
            reviewerId: "admin-user-1",
            reviewedAt: new Date(),
        } as any);

        let capturedData: any = null;
        vi.mocked(prisma.post.updateMany).mockImplementation((async ({ data }: any) => {
            capturedData = data;
            return { count: 1 } as any;
        }) as any);

        const res = await updateStatus(
            new Request("http://localhost/api/posts/post-100/status", {
                method: "PATCH",
                body: JSON.stringify({ status: "PENDING_REVIEW" }),
            }),
            { params: Promise.resolve({ id: "post-100" }) }
        );

        expect(res.status).toBe(200);
        expect(capturedData.status).toBe("PENDING_REVIEW");
        expect(capturedData.submittedAt).toBeInstanceOf(Date);
        expect(capturedData.reviewedAt).toBeNull();
        expect(capturedData.reviewerId).toBeNull();
        expect(capturedData.rejectionReason).toBeNull();
    });

    // 5. Admin lifecycle transitions enforce strict source states and validate reasons
    it("5. Admin status transitions enforce valid source states, require reasons for rejection, and populate metadata", async () => {
        vi.mocked(auth).mockResolvedValue({ user: adminUser } as any);

        // A. Admin publishing non-pending post fails (400)
        for (const invalidSource of ["DRAFT", "REJECTED", "ARCHIVED", "CHANGES_REQUESTED"]) {
            vi.mocked(prisma.post.findUnique).mockResolvedValue({
                ...samplePost,
                status: invalidSource,
            } as any);

            const pubFail = await updateStatus(
                new Request("http://localhost/api/posts/post-100/status", {
                    method: "PATCH",
                    body: JSON.stringify({ status: "PUBLISHED" }),
                }),
                { params: Promise.resolve({ id: "post-100" }) }
            );
            expect(pubFail.status).toBe(400);
            const data = await pubFail.json();
            expect(data.message).toContain("Only posts pending review can be published");
        }

        // B. Admin rejecting without reason fails (400)
        vi.mocked(prisma.post.findUnique).mockResolvedValue({
            ...samplePost,
            status: "PENDING_REVIEW",
        } as any);

        const badReject = await updateStatus(
            new Request("http://localhost/api/posts/post-100/status", {
                method: "PATCH",
                body: JSON.stringify({ status: "REJECTED", reason: "bad" }), // < 5 chars
            }),
            { params: Promise.resolve({ id: "post-100" }) }
        );
        expect(badReject.status).toBe(400);
        const badData = await badReject.json();
        expect(badData.message).toContain("meaningful reason");

        // C. Admin valid review decision (REJECTED with reason)
        let capturedData: any = null;
        vi.mocked(prisma.post.updateMany).mockImplementation((async ({ data }: any) => {
            capturedData = data;
            return { count: 1 } as any;
        }) as any);

        const validReject = await updateStatus(
            new Request("http://localhost/api/posts/post-100/status", {
                method: "PATCH",
                body: JSON.stringify({ status: "REJECTED", reason: "Content needs substantial citations." }),
            }),
            { params: Promise.resolve({ id: "post-100" }) }
        );
        expect(validReject.status).toBe(200);
        expect(capturedData.status).toBe("REJECTED");
        expect(capturedData.rejectionReason).toBe("Content needs substantial citations.");
        expect(capturedData.reviewerId).toBe(adminUser.id);
        expect(capturedData.reviewedAt).toBeInstanceOf(Date);

        // D. Admin valid publish from PENDING_REVIEW
        const validPublish = await updateStatus(
            new Request("http://localhost/api/posts/post-100/status", {
                method: "PATCH",
                body: JSON.stringify({ status: "PUBLISHED" }),
            }),
            { params: Promise.resolve({ id: "post-100" }) }
        );
        expect(validPublish.status).toBe(200);
        expect(capturedData.status).toBe("PUBLISHED");
        expect(capturedData.publishedAt).toBeInstanceOf(Date);
        expect(capturedData.reviewedAt).toBeInstanceOf(Date);
        expect(capturedData.reviewerId).toBe(adminUser.id);
        expect(capturedData.rejectionReason).toBeNull();

        // E. Admin archive from PUBLISHED
        vi.mocked(prisma.post.findUnique).mockResolvedValue({
            ...samplePost,
            status: "PUBLISHED",
            publishedAt: new Date(),
        } as any);

        const validArchive = await updateStatus(
            new Request("http://localhost/api/posts/post-100/status", {
                method: "PATCH",
                body: JSON.stringify({ status: "ARCHIVED" }),
            }),
            { params: Promise.resolve({ id: "post-100" }) }
        );
        expect(validArchive.status).toBe(200);
        expect(capturedData.status).toBe("ARCHIVED");

        // F. Admin unarchive from ARCHIVED to DRAFT resets review metadata
        vi.mocked(prisma.post.findUnique).mockResolvedValue({
            ...samplePost,
            status: "ARCHIVED",
            publishedAt: new Date(),
            reviewerId: adminUser.id,
            reviewedAt: new Date(),
            submittedAt: new Date(),
        } as any);

        const validUnarchive = await updateStatus(
            new Request("http://localhost/api/posts/post-100/status", {
                method: "PATCH",
                body: JSON.stringify({ status: "DRAFT" }),
            }),
            { params: Promise.resolve({ id: "post-100" }) }
        );
        expect(validUnarchive.status).toBe(200);
        expect(capturedData.status).toBe("DRAFT");
        expect(capturedData.publishedAt).toBeNull();
        expect(capturedData.reviewedAt).toBeNull();
        expect(capturedData.reviewerId).toBeNull();
        expect(capturedData.submittedAt).toBeNull();
        expect(capturedData.rejectionReason).toBeNull();
    });

    // 6. Trashed posts cannot be edited, submitted, or revision-restored (410)
    it("6. Trashed posts cannot be edited, submitted, or revision-restored (410 Gone)", async () => {
        vi.mocked(auth).mockResolvedValue({ user: writer1 } as any);
        const trashedPost = {
            ...samplePost,
            authorId: writer1.id,
            deletedAt: new Date(),
        };

        vi.mocked(prisma.post.findUnique).mockResolvedValue(trashedPost as any);

        // Edit attempt on trashed post -> 410
        const patchRes = await patchPost(
            new Request("http://localhost/api/posts/post-100", {
                method: "PATCH",
                body: JSON.stringify({
                    title: "Edit Trashed Post",
                    excerpt: "Valid excerpt exceeding twenty characters easily.",
                    content: "Valid body content exceeding fifty characters required easily.",
                }),
            }),
            { params: Promise.resolve({ id: "post-100" }) }
        );
        expect(patchRes.status).toBe(410);

        // Submit attempt on trashed post -> 410
        const statusRes = await updateStatus(
            new Request("http://localhost/api/posts/post-100/status", {
                method: "PATCH",
                body: JSON.stringify({ status: "PENDING_REVIEW" }),
            }),
            { params: Promise.resolve({ id: "post-100" }) }
        );
        expect(statusRes.status).toBe(410);

        // Revision restore on trashed post -> 410
        vi.mocked(prisma.postRevision.findFirst).mockResolvedValue({
            id: "rev-1",
            postId: "post-100",
            slug: "test-post-title",
            title: "Old Title",
            content: "Old Content",
            status: "DRAFT",
        } as any);

        const revRestoreRes = await restoreRevision(
            new Request("http://localhost/api/posts/post-100/revisions/rev-1/restore", { method: "PATCH" }),
            { params: Promise.resolve({ id: "post-100", revisionId: "rev-1" }) }
        );
        expect(revRestoreRes.status).toBe(410);
    });

    // 7. Guarded concurrent transition returns 409 Conflict
    it("7. A guarded concurrent transition that no longer matches returns 409 Conflict", async () => {
        vi.mocked(auth).mockResolvedValue({ user: adminUser } as any);
        vi.mocked(prisma.post.findUnique).mockResolvedValue({
            ...samplePost,
            status: "PENDING_REVIEW",
        } as any);

        // Simulate updateMany matching 0 rows because another process modified the status
        vi.mocked(prisma.post.updateMany).mockResolvedValue({ count: 0 } as any);

        const res = await updateStatus(
            new Request("http://localhost/api/posts/post-100/status", {
                method: "PATCH",
                body: JSON.stringify({ status: "PUBLISHED" }),
            }),
            { params: Promise.resolve({ id: "post-100" }) }
        );

        expect(res.status).toBe(409);
        const data = await res.json();
        expect(data.message).toContain("Conflict");
    });

    // 8. Writers cannot soft-delete published or pending-review posts
    it("8. Writers cannot soft-delete published or pending-review posts (403), while drafts can be deleted and admin can delete any", async () => {
        vi.mocked(auth).mockResolvedValue({ user: writer1 } as any);

        // Writer cannot delete PUBLISHED
        vi.mocked(prisma.post.findUnique).mockResolvedValue({
            ...samplePost,
            authorId: writer1.id,
            status: "PUBLISHED",
            deletedAt: null,
        } as any);

        const delPubRes = await deletePost(
            new Request("http://localhost/api/posts/post-100", { method: "DELETE" }),
            { params: Promise.resolve({ id: "post-100" }) }
        );
        expect(delPubRes.status).toBe(403);
        const pubData = await delPubRes.json();
        expect(pubData.message).toContain("published");

        // Writer cannot delete PENDING_REVIEW
        vi.mocked(prisma.post.findUnique).mockResolvedValue({
            ...samplePost,
            authorId: writer1.id,
            status: "PENDING_REVIEW",
            deletedAt: null,
        } as any);

        const delPendingRes = await deletePost(
            new Request("http://localhost/api/posts/post-100", { method: "DELETE" }),
            { params: Promise.resolve({ id: "post-100" }) }
        );
        expect(delPendingRes.status).toBe(403);
        const pendingData = await delPendingRes.json();
        expect(pendingData.message).toContain("pending review");

        // Writer can delete DRAFT
        vi.mocked(prisma.post.findUnique).mockResolvedValue({
            ...samplePost,
            authorId: writer1.id,
            status: "DRAFT",
            deletedAt: null,
        } as any);
        vi.mocked(prisma.post.update).mockResolvedValue({ ...samplePost, deletedAt: new Date() } as any);

        const delDraftRes = await deletePost(
            new Request("http://localhost/api/posts/post-100", { method: "DELETE" }),
            { params: Promise.resolve({ id: "post-100" }) }
        );
        expect(delDraftRes.status).toBe(200);

        // Admin can delete PUBLISHED
        vi.mocked(auth).mockResolvedValue({ user: adminUser } as any);
        vi.mocked(prisma.post.findUnique).mockResolvedValue({
            ...samplePost,
            authorId: writer1.id,
            status: "PUBLISHED",
            deletedAt: null,
        } as any);

        const adminDelRes = await deletePost(
            new Request("http://localhost/api/posts/post-100", { method: "DELETE" }),
            { params: Promise.resolve({ id: "post-100" }) }
        );
        expect(adminDelRes.status).toBe(200);
    });

    // 9. Revision restoration preserves post status for both writers and admins
    it("9. Revision restoration preserves current post workflow status for both writers and admins", async () => {
        const historicalPublishedRevision = {
            id: "rev-published",
            postId: "post-100",
            title: "Old Published Revision",
            slug: "test-post-title",
            excerpt: "Excerpt",
            content: "Content",
            featuredImage: null,
            status: "PUBLISHED",
            seoTitle: null,
            seoDescription: null,
            seoKeywords: null,
            readingTime: 1,
            categoryId: null,
            authorId: writer1.id,
        };

        vi.mocked(prisma.postRevision.findFirst).mockResolvedValue(historicalPublishedRevision as any);
        vi.mocked(prisma.post.findFirst).mockResolvedValue(null); // No slug conflict
        vi.mocked(prisma.postRevision.create).mockResolvedValue({} as any);

        let restoreData: any = null;
        vi.mocked(prisma.post.update).mockImplementation((async ({ data }: any) => {
            restoreData = data;
            return { ...samplePost, ...data } as any;
        }) as any);

        // Writer restores revision on DRAFT post -> status remains DRAFT
        vi.mocked(auth).mockResolvedValue({ user: writer1 } as any);
        vi.mocked(prisma.post.findUnique).mockResolvedValue({
            ...samplePost,
            status: "DRAFT",
            authorId: writer1.id,
        } as any);

        const writerRestore = await restoreRevision(
            new Request("http://localhost/api/posts/post-100/revisions/rev-published/restore", { method: "PATCH" }),
            { params: Promise.resolve({ id: "post-100", revisionId: "rev-published" }) }
        );
        expect(writerRestore.status).toBe(200);
        expect(restoreData.status).toBe("DRAFT"); // Never becomes PUBLISHED!

        // Admin restores revision on DRAFT post -> status remains DRAFT
        vi.mocked(auth).mockResolvedValue({ user: adminUser } as any);
        const adminRestore = await restoreRevision(
            new Request("http://localhost/api/posts/post-100/revisions/rev-published/restore", { method: "PATCH" }),
            { params: Promise.resolve({ id: "post-100", revisionId: "rev-published" }) }
        );
        expect(adminRestore.status).toBe(200);
        expect(restoreData.status).toBe("DRAFT"); // Admin cannot accidentally publish via restore!
    });

    // 10. Revision slug conflicts return 409 and create no orphaned revision
    it("10. Revision slug conflicts return 409 Conflict and create no orphaned revision", async () => {
        vi.mocked(auth).mockResolvedValue({ user: writer1 } as any);

        const revisionWithOldSlug = {
            id: "rev-old-slug",
            postId: "post-100",
            title: "Original Post",
            slug: "conflicting-slug",
            excerpt: "Excerpt",
            content: "Content",
            featuredImage: null,
            status: "DRAFT",
            seoTitle: null,
            seoDescription: null,
            seoKeywords: null,
            readingTime: 1,
            categoryId: null,
            authorId: writer1.id,
        };

        vi.mocked(prisma.postRevision.findFirst).mockResolvedValue(revisionWithOldSlug as any);
        vi.mocked(prisma.post.findUnique).mockResolvedValue({
            ...samplePost,
            slug: "current-post-slug",
            authorId: writer1.id,
            status: "DRAFT",
        } as any);

        // Simulate another post holding "conflicting-slug"
        vi.mocked(prisma.post.findFirst).mockResolvedValue({
            id: "post-other-999",
            slug: "conflicting-slug",
        } as any);

        const conflictRes = await restoreRevision(
            new Request("http://localhost/api/posts/post-100/revisions/rev-old-slug/restore", { method: "PATCH" }),
            { params: Promise.resolve({ id: "post-100", revisionId: "rev-old-slug" }) }
        );

        expect(conflictRes.status).toBe(409);
        const conflictData = await conflictRes.json();
        expect(conflictData.message).toContain("slug is in use by another post");
        // Ensure no revision was created
        expect(prisma.postRevision.create).not.toHaveBeenCalled();
    });

    // 10b. Concurrent P2002 unique constraint during transaction returns 409 Conflict without leaking details, and unrelated errors return 500
    it("10b. Concurrent P2002 unique constraint error during transaction returns 409 Conflict without exposing DB details, while unrelated errors return 500", async () => {
        vi.mocked(auth).mockResolvedValue({ user: writer1 } as any);

        const revisionToRestore = {
            id: "rev-race-slug",
            postId: "post-100",
            title: "Original Post",
            slug: "race-condition-slug",
            excerpt: "Excerpt",
            content: "Content",
            featuredImage: null,
            status: "DRAFT",
            seoTitle: null,
            seoDescription: null,
            seoKeywords: null,
            readingTime: 1,
            categoryId: null,
            authorId: writer1.id,
        };

        vi.mocked(prisma.postRevision.findFirst).mockResolvedValue(revisionToRestore as any);
        vi.mocked(prisma.post.findUnique).mockResolvedValue({
            ...samplePost,
            slug: "current-post-slug",
            authorId: writer1.id,
            status: "DRAFT",
        } as any);

        // Pre-check passes (no conflict detected before transaction)
        vi.mocked(prisma.post.findFirst).mockResolvedValue(null);

        // Simulate concurrent P2002 unique constraint error thrown during the transaction
        const p2002Error = new Prisma.PrismaClientKnownRequestError(
            "Unique constraint failed on the constraint: `Post_slug_key`",
            { code: "P2002", clientVersion: "6.19.3" }
        );
        vi.mocked(prisma.$transaction).mockRejectedValueOnce(p2002Error);

        const p2002Res = await restoreRevision(
            new Request("http://localhost/api/posts/post-100/revisions/rev-race-slug/restore", { method: "PATCH" }),
            { params: Promise.resolve({ id: "post-100", revisionId: "rev-race-slug" }) }
        );

        // Verify route returns 409 Conflict
        expect(p2002Res.status).toBe(409);
        const p2002Data = await p2002Res.json();
        expect(p2002Data.success).toBe(false);
        expect(p2002Data.message).toContain("Conflict: Cannot restore revision because its slug is in use by another post.");

        // Verify response does NOT expose internal database details
        expect(p2002Data.message).not.toContain("Post_slug_key");
        expect(p2002Data.message).not.toContain("P2002");
        expect(p2002Data.message).not.toContain("constraint");
        expect(p2002Data.message).not.toContain("clientVersion");
        expect(p2002Data.details).toBeUndefined();

        // Verify transaction failure behavior: $transaction was called and rejected atomically
        expect(prisma.$transaction).toHaveBeenCalled();

        // Simulate an unrelated database failure during transaction (e.g. connection pool error)
        const genericDbError = new Error("FATAL: connection pool exhausted");
        vi.mocked(prisma.$transaction).mockRejectedValueOnce(genericDbError);

        const genericRes = await restoreRevision(
            new Request("http://localhost/api/posts/post-100/revisions/rev-race-slug/restore", { method: "PATCH" }),
            { params: Promise.resolve({ id: "post-100", revisionId: "rev-race-slug" }) }
        );

        // Unrelated errors still follow existing generic 500 error path
        expect(genericRes.status).toBe(500);
        const genericData = await genericRes.json();
        expect(genericData.success).toBe(false);
        expect(genericData.message).toBe("Failed to restore revision");
        expect(genericData.message).not.toContain("connection pool");
    });

    // 11. Bulk publishing enforces PENDING_REVIEW, records reviewer metadata, and reports count
    it("11. Bulk publishing restricts to PENDING_REVIEW posts, records reviewer metadata, and reports actual updates", async () => {
        // Non-admin attempt -> 403
        vi.mocked(auth).mockResolvedValue({ user: writer1 } as any);
        const nonAdminRes = await bulkAction(
            new Request("http://localhost/api/posts/bulk", {
                method: "POST",
                body: JSON.stringify({ action: "publish", ids: ["post-1", "post-2"] }),
            })
        );
        expect(nonAdminRes.status).toBe(403);

        // Admin bulk publish
        vi.mocked(auth).mockResolvedValue({ user: adminUser } as any);
        let capturedWhere: any = null;
        let capturedData: any = null;
        vi.mocked(prisma.post.updateMany).mockImplementation((async ({ where, data }: any) => {
            capturedWhere = where;
            capturedData = data;
            return { count: 2 } as any;
        }) as any);

        const adminBulkRes = await bulkAction(
            new Request("http://localhost/api/posts/bulk", {
                method: "POST",
                body: JSON.stringify({ action: "publish", ids: ["post-1", "post-2"] }),
            })
        );

        expect(adminBulkRes.status).toBe(200);
        const body = await adminBulkRes.json();
        expect(body.count).toBe(2);

        // Verify query conditions
        expect(capturedWhere.status).toBe("PENDING_REVIEW");
        expect(capturedWhere.deletedAt).toBeNull();
        expect(capturedWhere.id.in).toEqual(["post-1", "post-2"]);

        // Verify reviewer metadata
        expect(capturedData.status).toBe("PUBLISHED");
        expect(capturedData.reviewerId).toBe(adminUser.id);
        expect(capturedData.reviewedAt).toBeInstanceOf(Date);
        expect(capturedData.publishedAt).toBeInstanceOf(Date);
        expect(capturedData.rejectionReason).toBeNull();
    });

    // 12. Cross-author boundaries, media scoping, and existing RBAC behaviors
    it("12. Scoping boundaries for cross-author posts, revisions, and media remain strictly enforced", async () => {
        // Writer 2 cannot view Writer 1's post revisions (403)
        vi.mocked(auth).mockResolvedValue({ user: writer2 } as any);
        vi.mocked(prisma.post.findUnique).mockResolvedValue({
            ...samplePost,
            authorId: writer1.id,
        } as any);
        vi.mocked(prisma.post.findFirst).mockResolvedValue({
            ...samplePost,
            authorId: writer1.id,
        } as any);

        const listRevRes = await listRevisions(
            new NextRequest("http://localhost/api/posts/post-100/revisions"),
            { params: Promise.resolve({ id: "post-100" }) }
        );
        expect(listRevRes.status).toBe(403);

        // Writer 2 cannot view or edit Writer 1's post (403)
        const getPostRes = await getPost(
            new NextRequest("http://localhost/api/posts/post-100"),
            { params: Promise.resolve({ id: "post-100" }) }
        );
        expect(getPostRes.status).toBe(403);

        // Writer 2 cannot view Writer 1's media (403)
        vi.mocked(prisma.media.findUnique).mockResolvedValue({
            id: "media-1",
            userId: writer1.id,
            deletedAt: null,
        } as any);

        const getMediaRes = await getMedia(
            new Request("http://localhost/api/media/media-1"),
            { params: Promise.resolve({ id: "media-1" }) }
        );
        expect(getMediaRes.status).toBe(403);

        // Writer 1 can soft-delete and restore own draft
        vi.mocked(auth).mockResolvedValue({ user: writer1 } as any);
        vi.mocked(prisma.post.findUnique).mockResolvedValue({
            ...samplePost,
            authorId: writer1.id,
            deletedAt: new Date(),
        } as any);
        vi.mocked(prisma.post.update).mockResolvedValue({
            ...samplePost,
            deletedAt: null,
        } as any);

        const restorePostRes = await restorePost(
            new Request("http://localhost/api/posts/post-100/restore", { method: "PATCH" }),
            { params: Promise.resolve({ id: "post-100" }) }
        );
        expect(restorePostRes.status).toBe(200);
    });
});
