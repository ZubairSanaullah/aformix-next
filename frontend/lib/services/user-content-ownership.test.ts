import { describe, it, expect, vi, beforeEach } from "vitest";
import { NextRequest } from "next/server";
import {
    requireOwnerOrAdmin,
    assertOwnerOrAdmin,
    AuthorizationError,
    isAuthorizationError,
} from "@/lib/auth/authorization";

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
            findFirst: vi.fn(),
            findUnique: vi.fn(),
            update: vi.fn(),
        },
        postRevision: {
            create: vi.fn(),
            findFirst: vi.fn(),
            findUnique: vi.fn(),
        },
        media: {
            findUnique: vi.fn(),
            update: vi.fn(),
        },
        folder: {
            findUnique: vi.fn(),
        },
        $transaction: vi.fn(async (callbackOrPromises) => {
            if (Array.isArray(callbackOrPromises)) {
                return Promise.all(callbackOrPromises);
            }
            return callbackOrPromises(prisma);
        }),
    },
}));

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

// Handlers for Blog Posts
import {
    GET as getPost,
    PATCH as patchPost,
    DELETE as deletePost,
} from "@/app/api/posts/[id]/route";
import { GET as getRevision } from "@/app/api/posts/[id]/revisions/[revisionId]/route";

// Handlers for Media
import {
    GET as getMedia,
    PATCH as patchMedia,
    DELETE as deleteMedia,
} from "@/app/api/media/[id]/route";

describe("Phase 1.3 (Revised) — User-Content Ownership Lockdown", () => {
    const authorUser = {
        id: "author-user-1",
        name: "Author User",
        email: "author@test.local",
        role: "USER" as const,
        isBlogWriter: true,
    };

    const otherUser = {
        id: "other-user-2",
        name: "Other User",
        email: "other@test.local",
        role: "USER" as const,
        isBlogWriter: true,
    };

    const adminUser = {
        id: "admin-user-3",
        name: "Admin User",
        email: "admin@test.local",
        role: "ADMIN" as const,
        isBlogWriter: false,
    };

    const ordinaryUser = {
        id: "ordinary-user-4",
        name: "Ordinary User",
        email: "ordinary@test.local",
        role: "USER" as const,
        isBlogWriter: false,
    };

    const samplePost = {
        id: "post-100",
        title: "Original Blog Post Title",
        slug: "original-blog-post-title",
        excerpt: "This is a detailed excerpt that exceeds twenty characters easily.",
        content: "This is the body content of the blog post and it comfortably satisfies the fifty character requirement.",
        featuredImage: null,
        status: "DRAFT",
        seoTitle: null,
        seoDescription: null,
        seoKeywords: null,
        readingTime: 2,
        categoryId: "cat-1",
        authorId: "author-user-1",
        deletedAt: null,
        category: { id: "cat-1", name: "Engineering" },
        tags: [{ id: "tag-1", name: "NextJS" }],
    };

    const sampleRevision = {
        id: "rev-200",
        postId: "post-100",
        title: "Historical Revision Title",
        slug: "historical-revision-title",
        excerpt: "Historical excerpt exceeding twenty characters.",
        content: "Historical body content of the post exceeding fifty characters.",
        featuredImage: null,
        status: "DRAFT",
        seoTitle: null,
        seoDescription: null,
        seoKeywords: null,
        readingTime: 2,
        categoryId: "cat-1",
        authorId: "author-user-1",
        createdAt: new Date(),
        author: { id: "author-user-1", name: "Author User", email: "author@test.local", image: null },
        post: { authorId: "author-user-1" },
    };

    const sampleMedia = {
        id: "media-300",
        filename: "test-file.png",
        originalName: "test-file.png",
        url: "https://storage.example.com/test-file.png",
        mimeType: "image/png",
        type: "IMAGE",
        size: 1024,
        width: 100,
        height: 100,
        alt: "Sample image",
        folderId: "folder-1",
        userId: "author-user-1",
        deletedAt: null,
        folder: { id: "folder-1", name: "uploads" },
    };

    const validPostPayload = {
        title: "Updated Blog Post Title",
        excerpt: "This is an updated excerpt that exceeds twenty characters comfortably.",
        content: "This is the updated body content of the post that exceeds fifty characters comfortably.",
        categoryId: "cat-1",
        tagIds: ["tag-1"],
    };

    beforeEach(() => {
        vi.clearAllMocks();
        vi.mocked(prisma.user.findUnique).mockImplementation((async ({ where }: any) => {
            if (where?.id === authorUser.id) return authorUser as any;
            if (where?.id === otherUser.id) return otherUser as any;
            if (where?.id === adminUser.id) return adminUser as any;
            if (where?.id === ordinaryUser.id) return ordinaryUser as any;
            return null;
        }) as any);
    });

    describe("1. Canonical requireOwnerOrAdmin & assertOwnerOrAdmin Utilities", () => {
        it("Rejects unauthenticated call with 401 AuthorizationError", async () => {
            vi.mocked(auth).mockResolvedValue(null as any);

            await expect(requireOwnerOrAdmin("author-user-1")).rejects.toThrow(AuthorizationError);
            const res = await assertOwnerOrAdmin("author-user-1");
            expect(res.user).toBeNull();
            expect(res.error?.status).toBe(401);
        });

        it("Allows matching author with USER role", async () => {
            vi.mocked(auth).mockResolvedValue({ user: authorUser } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue(authorUser as any);

            const user = await requireOwnerOrAdmin("author-user-1");
            expect(user.id).toBe("author-user-1");

            const res = await assertOwnerOrAdmin("author-user-1");
            expect(res.error).toBeNull();
            expect(res.user?.id).toBe("author-user-1");
        });

        it("Rejects different non-admin user with 403", async () => {
            vi.mocked(auth).mockResolvedValue({ user: otherUser } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue(otherUser as any);

            await expect(requireOwnerOrAdmin("author-user-1")).rejects.toThrow(AuthorizationError);
            const res = await assertOwnerOrAdmin("author-user-1");
            expect(res.user).toBeNull();
            expect(res.error?.status).toBe(403);
        });

        it("Allows ADMIN user regardless of resource owner", async () => {
            vi.mocked(auth).mockResolvedValue({ user: adminUser } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue(adminUser as any);

            const user = await requireOwnerOrAdmin("author-user-1");
            expect(user.id).toBe("admin-user-3");
            expect(user.role).toBe("ADMIN");

            const res = await assertOwnerOrAdmin("author-user-1");
            expect(res.error).toBeNull();
            expect(res.user?.role).toBe("ADMIN");
        });
    });

    describe("2. Blog Post Ownership Enforcement (GET, PATCH, DELETE)", () => {
        it("Unauthenticated request to GET/PATCH/DELETE /api/posts/[id] returns 401", async () => {
            vi.mocked(auth).mockResolvedValue(null as any);

            const getRes = await getPost(new Request("http://localhost/api/posts/post-100"), {
                params: Promise.resolve({ id: "post-100" }),
            });
            expect(getRes.status).toBe(401);

            const patchRes = await patchPost(
                new Request("http://localhost/api/posts/post-100", {
                    method: "PATCH",
                    body: JSON.stringify(validPostPayload),
                }),
                { params: Promise.resolve({ id: "post-100" }) }
            );
            expect(patchRes.status).toBe(401);

            const delRes = await deletePost(new Request("http://localhost/api/posts/post-100", { method: "DELETE" }), {
                params: Promise.resolve({ id: "post-100" }),
            });
            expect(delRes.status).toBe(401);
        });

        it("Author can GET, PATCH, and DELETE their own post", async () => {
            vi.mocked(auth).mockResolvedValue({ user: authorUser } as any);
            vi.mocked(prisma.post.findFirst).mockImplementation(((async ({ where }: any) => {
                if (where?.id === "post-100") return samplePost as any;
                return null;
            }) as any));
            vi.mocked(prisma.post.findUnique).mockResolvedValue(samplePost as any);
            vi.mocked(prisma.postRevision.create).mockResolvedValue({} as any);
            vi.mocked(prisma.post.update).mockResolvedValue({ ...samplePost, title: "Updated" } as any);

            // GET
            const getRes = await getPost(new Request("http://localhost/api/posts/post-100"), {
                params: Promise.resolve({ id: "post-100" }),
            });
            expect(getRes.status).toBe(200);
            const getJson = await getRes.json();
            expect(getJson.success).toBe(true);
            expect(getJson.post.id).toBe("post-100");

            // PATCH
            const patchRes = await patchPost(
                new Request("http://localhost/api/posts/post-100", {
                    method: "PATCH",
                    body: JSON.stringify(validPostPayload),
                }),
                { params: Promise.resolve({ id: "post-100" }) }
            );
            expect(patchRes.status).toBe(200);

            // DELETE
            const delRes = await deletePost(new Request("http://localhost/api/posts/post-100", { method: "DELETE" }), {
                params: Promise.resolve({ id: "post-100" }),
            });
            expect(delRes.status).toBe(200);
        });

        it("Different non-admin user is denied (403) on GET, PATCH, DELETE of someone else's post", async () => {
            vi.mocked(auth).mockResolvedValue({ user: otherUser } as any);
            vi.mocked(prisma.post.findFirst).mockResolvedValue(samplePost as any);
            vi.mocked(prisma.post.findUnique).mockResolvedValue(samplePost as any);

            // GET
            const getRes = await getPost(new Request("http://localhost/api/posts/post-100"), {
                params: Promise.resolve({ id: "post-100" }),
            });
            expect(getRes.status).toBe(403);
            const getJson = await getRes.json();
            expect(getJson.error).toContain("permission");

            // PATCH
            const patchRes = await patchPost(
                new Request("http://localhost/api/posts/post-100", {
                    method: "PATCH",
                    body: JSON.stringify(validPostPayload),
                }),
                { params: Promise.resolve({ id: "post-100" }) }
            );
            expect(patchRes.status).toBe(403);

            // DELETE
            const delRes = await deletePost(new Request("http://localhost/api/posts/post-100", { method: "DELETE" }), {
                params: Promise.resolve({ id: "post-100" }),
            });
            expect(delRes.status).toBe(403);
        });

        it("ADMIN user can GET, PATCH, and DELETE any post regardless of author", async () => {
            vi.mocked(auth).mockResolvedValue({ user: adminUser } as any);
            vi.mocked(prisma.post.findFirst).mockImplementation(((async ({ where }: any) => {
                if (where?.id === "post-100") return samplePost as any;
                return null;
            }) as any));
            vi.mocked(prisma.post.findUnique).mockResolvedValue(samplePost as any);
            vi.mocked(prisma.postRevision.create).mockResolvedValue({} as any);
            vi.mocked(prisma.post.update).mockResolvedValue({ ...samplePost, title: "Admin Updated" } as any);

            // GET
            const getRes = await getPost(new Request("http://localhost/api/posts/post-100"), {
                params: Promise.resolve({ id: "post-100" }),
            });
            expect(getRes.status).toBe(200);

            // PATCH
            const patchRes = await patchPost(
                new Request("http://localhost/api/posts/post-100", {
                    method: "PATCH",
                    body: JSON.stringify(validPostPayload),
                }),
                { params: Promise.resolve({ id: "post-100" }) }
            );
            expect(patchRes.status).toBe(200);

            // DELETE
            const delRes = await deletePost(new Request("http://localhost/api/posts/post-100", { method: "DELETE" }), {
                params: Promise.resolve({ id: "post-100" }),
            });
            expect(delRes.status).toBe(200);
        });

        it("GET /api/posts/[id]/revisions/[revisionId] enforces author ownership and allows admin", async () => {
            vi.mocked(prisma.postRevision.findFirst).mockResolvedValue(sampleRevision as any);

            // 1. Unauthenticated -> 401
            vi.mocked(auth).mockResolvedValue(null as any);
            const unauthRes = await getRevision(new Request("http://localhost"), {
                params: Promise.resolve({ id: "post-100", revisionId: "rev-200" }),
            });
            expect(unauthRes.status).toBe(401);

            // 2. Other user -> 403
            vi.mocked(auth).mockResolvedValue({ user: otherUser } as any);
            const otherRes = await getRevision(new Request("http://localhost"), {
                params: Promise.resolve({ id: "post-100", revisionId: "rev-200" }),
            });
            expect(otherRes.status).toBe(403);

            // 3. Author user -> 200
            vi.mocked(auth).mockResolvedValue({ user: authorUser } as any);
            const authorRes = await getRevision(new Request("http://localhost"), {
                params: Promise.resolve({ id: "post-100", revisionId: "rev-200" }),
            });
            expect(authorRes.status).toBe(200);

            // 4. Admin user -> 200
            vi.mocked(auth).mockResolvedValue({ user: adminUser } as any);
            const adminRes = await getRevision(new Request("http://localhost"), {
                params: Promise.resolve({ id: "post-100", revisionId: "rev-200" }),
            });
            expect(adminRes.status).toBe(200);
        });
    });

    describe("3. Media Ownership Enforcement (GET, PATCH, DELETE)", () => {
        it("Unauthenticated request to GET/PATCH/DELETE /api/media/[id] returns 401", async () => {
            vi.mocked(auth).mockResolvedValue(null as any);

            const getRes = await getMedia(new Request("http://localhost/api/media/media-300"), {
                params: Promise.resolve({ id: "media-300" }),
            });
            expect(getRes.status).toBe(401);

            const patchRes = await patchMedia(
                new Request("http://localhost/api/media/media-300", {
                    method: "PATCH",
                    body: JSON.stringify({ alt: "New Alt" }),
                }),
                { params: Promise.resolve({ id: "media-300" }) }
            );
            expect(patchRes.status).toBe(401);

            const delRes = await deleteMedia(new Request("http://localhost/api/media/media-300", { method: "DELETE" }), {
                params: Promise.resolve({ id: "media-300" }),
            });
            expect(delRes.status).toBe(401);
        });

        it("Non-writer is denied (403) on GET, PATCH, DELETE of /api/media/[id], list, and upload, while writer cannot access another user's media", async () => {
            const { GET: listMedia } = await import("@/app/api/media/route");
            const { POST: uploadMedia } = await import("@/app/api/media/upload/route");

            // 1. Ordinary user without isBlogWriter is denied (403)
            vi.mocked(auth).mockResolvedValue({ user: ordinaryUser } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue(ordinaryUser as any);
            vi.mocked(prisma.media.findUnique).mockResolvedValue(sampleMedia as any);

            // GET /api/media/[id]
            const getRes = await getMedia(new Request("http://localhost/api/media/media-300"), {
                params: Promise.resolve({ id: "media-300" }),
            });
            expect(getRes.status).toBe(403);
            const getJson = await getRes.json();
            expect(getJson.error).toContain("Blog writer access required");

            // PATCH /api/media/[id]
            const patchRes = await patchMedia(
                new Request("http://localhost/api/media/media-300", {
                    method: "PATCH",
                    body: JSON.stringify({ alt: "New Alt" }),
                }),
                { params: Promise.resolve({ id: "media-300" }) }
            );
            expect(patchRes.status).toBe(403);

            // DELETE /api/media/[id]
            const delRes = await deleteMedia(new Request("http://localhost/api/media/media-300", { method: "DELETE" }), {
                params: Promise.resolve({ id: "media-300" }),
            });
            expect(delRes.status).toBe(403);

            // list GET /api/media
            const listRes = await listMedia(new Request("http://localhost/api/media"));
            expect(listRes.status).toBe(403);

            // upload POST /api/media/upload
            const uploadRes = await uploadMedia(new Request("http://localhost/api/media/upload", { method: "POST" }));
            expect(uploadRes.status).toBe(403);

            // 2. Blog writer cannot access another author's media
            vi.mocked(auth).mockResolvedValue({ user: otherUser } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue(otherUser as any);
            const otherMediaRes = await getMedia(new Request("http://localhost/api/media/media-300"), {
                params: Promise.resolve({ id: "media-300" }),
            });
            expect(otherMediaRes.status).toBe(403);
            const otherMediaJson = await otherMediaRes.json();
            expect(otherMediaJson.error).toContain("Forbidden");
        });

        it("ADMIN user can GET, PATCH, and DELETE any media regardless of owner, and access list and upload", async () => {
            const { GET: listMedia } = await import("@/app/api/media/route");
            const { POST: uploadMedia } = await import("@/app/api/media/upload/route");
            const { supabaseAdmin } = await import("@/lib/supabase-admin");

            vi.mocked(auth).mockResolvedValue({ user: adminUser } as any);
            vi.mocked(prisma.user.findUnique).mockResolvedValue(adminUser as any);
            vi.mocked(prisma.media.findUnique).mockResolvedValue(sampleMedia as any);
            vi.mocked(prisma.media.update).mockResolvedValue({ ...sampleMedia, alt: "Admin Updated" } as any);
            (prisma.media as any).count = vi.fn().mockResolvedValue(1);
            (prisma.media as any).findMany = vi.fn().mockResolvedValue([sampleMedia]);
            (prisma.media as any).create = vi.fn().mockResolvedValue(sampleMedia);
            (prisma.folder as any).upsert = vi.fn().mockResolvedValue({ id: "folder-1", name: "uploads" });

            vi.spyOn(supabaseAdmin.storage, "from").mockReturnValue({
                upload: vi.fn().mockResolvedValue({ data: {}, error: null }),
                getPublicUrl: vi.fn().mockReturnValue({ data: { publicUrl: "https://example.com/test.txt" } }),
            } as any);

            // GET
            const getRes = await getMedia(new Request("http://localhost/api/media/media-300"), {
                params: Promise.resolve({ id: "media-300" }),
            });
            expect(getRes.status).toBe(200);

            // PATCH
            const patchRes = await patchMedia(
                new Request("http://localhost/api/media/media-300", {
                    method: "PATCH",
                    body: JSON.stringify({ alt: "Admin Updated" }),
                }),
                { params: Promise.resolve({ id: "media-300" }) }
            );
            expect(patchRes.status).toBe(200);

            // DELETE
            const delRes = await deleteMedia(new Request("http://localhost/api/media/media-300", { method: "DELETE" }), {
                params: Promise.resolve({ id: "media-300" }),
            });
            expect(delRes.status).toBe(200);

            // list GET /api/media
            const listRes = await listMedia(new Request("http://localhost/api/media"));
            expect(listRes.status).toBe(200);

            // upload POST /api/media/upload
            const formData = new FormData();
            formData.append("file", new File(["sample document content"], "test.txt", { type: "text/plain" }));
            const uploadRes = await uploadMedia(new Request("http://localhost/api/media/upload", {
                method: "POST",
                body: formData,
            }));
            expect(uploadRes.status).toBe(200);
        });
    });

    describe("4. Ownership Reassignment Tampering Defense", () => {
        it("Attempting to reassign authorId in post update payload is ignored and authorId remains unchanged", async () => {
            vi.mocked(auth).mockResolvedValue({ user: authorUser } as any);
            vi.mocked(prisma.post.findFirst).mockResolvedValue(null as any);
            vi.mocked(prisma.post.findUnique).mockResolvedValue(samplePost as any);
            vi.mocked(prisma.postRevision.create).mockResolvedValue({} as any);

            let capturedUpdateData: any = null;
            vi.mocked(prisma.post.update).mockImplementation(((async ({ data }: any) => {
                capturedUpdateData = data;
                return { ...samplePost, ...data } as any;
            }) as any));

            // Attacker attempts to pass authorId in payload
            const maliciousPayload = {
                ...validPostPayload,
                authorId: "attacker-user-id",
                userId: "attacker-user-id",
            };

            const patchRes = await patchPost(
                new Request("http://localhost/api/posts/post-100", {
                    method: "PATCH",
                    body: JSON.stringify(maliciousPayload),
                }),
                { params: Promise.resolve({ id: "post-100" }) }
            );

            expect(patchRes.status).toBe(200);
            expect(capturedUpdateData.authorId).toBeUndefined();
            expect(capturedUpdateData.userId).toBeUndefined();
        });

        it("Attempting to reassign userId in media update payload is ignored and userId remains unchanged", async () => {
            vi.mocked(auth).mockResolvedValue({ user: authorUser } as any);
            vi.mocked(prisma.media.findUnique).mockResolvedValue(sampleMedia as any);

            let capturedMediaData: any = null;
            vi.mocked(prisma.media.update).mockImplementation(((async ({ data }: any) => {
                capturedMediaData = data;
                return { ...sampleMedia, ...data } as any;
            }) as any));

            // Attacker attempts to pass userId in payload
            const maliciousPayload = {
                alt: "Updated Alt",
                userId: "attacker-user-id",
                ownerId: "attacker-user-id",
            };

            const patchRes = await patchMedia(
                new Request("http://localhost/api/media/media-300", {
                    method: "PATCH",
                    body: JSON.stringify(maliciousPayload),
                }),
                { params: Promise.resolve({ id: "media-300" }) }
            );

            expect(patchRes.status).toBe(200);
            expect(capturedMediaData.userId).toBeUndefined();
            expect(capturedMediaData.ownerId).toBeUndefined();
        });
    });
});
