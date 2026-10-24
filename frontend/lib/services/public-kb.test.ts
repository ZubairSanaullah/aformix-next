import { describe, it, expect, vi, beforeEach } from "vitest";
import ArticlePage, {
    generateMetadata as generateKbMetadata,
} from "@/app/kb/[categorySlug]/[articleSlug]/page";
import { KnowledgeArticleServiceError } from "@/lib/services/knowledge-articles";

vi.mock("@/lib/services/knowledge-articles", async () => {
    const actual = await vi.importActual<any>(
        "@/lib/services/knowledge-articles"
    );
    return {
        ...actual,
        getArticleBySlug: vi.fn(),
    };
});

import { getArticleBySlug } from "@/lib/services/knowledge-articles";

describe("Knowledge Base Public Article Resolution and Error Propagation", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("triggers not-found (NEXT_HTTP_ERROR_FALLBACK 404) when article is missing (404 KnowledgeArticleServiceError)", async () => {
        vi.mocked(getArticleBySlug).mockRejectedValueOnce(
            new KnowledgeArticleServiceError("Knowledge article not found.", 404)
        );

        await expect(
            ArticlePage({
                params: Promise.resolve({
                    categorySlug: "general",
                    articleSlug: "missing-article",
                }),
            })
        ).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
    });

    it("triggers not-found in generateMetadata when article is missing (404 KnowledgeArticleServiceError)", async () => {
        vi.mocked(getArticleBySlug).mockRejectedValueOnce(
            new KnowledgeArticleServiceError("Knowledge article not found.", 404)
        );

        await expect(
            generateKbMetadata({
                params: Promise.resolve({
                    categorySlug: "general",
                    articleSlug: "missing-article",
                }),
            })
        ).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
    });

    it("propagates unexpected database error without swallowing it into a not-found 404", async () => {
        const dbError = new Error("PrismaClientInitializationError: Can't reach database server");
        vi.mocked(getArticleBySlug).mockRejectedValueOnce(dbError);

        await expect(
            ArticlePage({
                params: Promise.resolve({
                    categorySlug: "general",
                    articleSlug: "db-failure",
                }),
            })
        ).rejects.toThrow("PrismaClientInitializationError: Can't reach database server");
    });

    it("propagates non-404 KnowledgeArticleServiceError (e.g. 500 status)", async () => {
        const service500 = new KnowledgeArticleServiceError(
            "Internal knowledge base service error",
            500
        );
        vi.mocked(getArticleBySlug).mockRejectedValueOnce(service500);

        await expect(
            ArticlePage({
                params: Promise.resolve({
                    categorySlug: "general",
                    articleSlug: "service-error",
                }),
            })
        ).rejects.toThrow("Internal knowledge base service error");
    });

    it("triggers not-found when article exists but is not published or is soft-deleted", async () => {
        const draftArticle = {
            id: "kb-draft",
            title: "Draft Article",
            slug: "draft-article",
            status: "DRAFT",
            visibility: "INTERNAL",
            deletedAt: null,
        };
        vi.mocked(getArticleBySlug).mockResolvedValueOnce(draftArticle as any);

        await expect(
            ArticlePage({
                params: Promise.resolve({
                    categorySlug: "general",
                    articleSlug: "draft-article",
                }),
            })
        ).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
    });
});
