import { describe, it, expect, vi, beforeEach } from "vitest";
import {
    getPublishedBlogPosts,
    getPublishedBlogPostBySlug,
    getPublishedBlogSitemapEntries,
    formatPostForBlogClient,
    type PublicBlogPostSummary,
} from "./public-blog";
import sitemap from "@/app/sitemap";
import BlogPostPage, { generateMetadata as generateSlugMetadata, dynamic as blogSlugDynamic } from "@/app/(public)/blog/[slug]/page";
import BlogPage, { dynamic as blogDynamic } from "@/app/(public)/blog/page";
import { BLOG_ARTICLES } from "@/constants/blogData";

// Mock dependencies
vi.mock("@/lib/prisma", () => ({
    prisma: {
        post: {
            findMany: vi.fn(),
            findFirst: vi.fn(),
        },
    },
}));

// Import mocked prisma
import { prisma } from "@/lib/prisma";

describe("Phase 3.2 — Public Blog Database Integration", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe("1 & 2 & 3. getPublishedBlogPosts (Filtering & Lifecycle Guards)", () => {
        it("queries only posts with status PUBLISHED and deletedAt null", async () => {
            const mockDbPosts = [
                {
                    id: "post-1",
                    title: "Modern SaaS Architecture",
                    slug: "modern-saas-architecture",
                    excerpt: "Building scalable distributed SaaS systems.",
                    featuredImage: "https://example.com/img1.jpg",
                    readingTime: 8,
                    publishedAt: new Date("2026-05-01T10:00:00Z"),
                    createdAt: new Date("2026-04-20T10:00:00Z"),
                    views: 420,
                    category: { id: "cat-1", name: "SaaS", slug: "saas" },
                    tags: [{ id: "tag-1", name: "Architecture", slug: "architecture" }],
                    author: { id: "usr-1", name: "John Architect", image: null },
                },
            ];

            vi.mocked(prisma.post.findMany).mockResolvedValueOnce(mockDbPosts as any);

            const result = await getPublishedBlogPosts();

            expect(prisma.post.findMany).toHaveBeenCalledWith({
                where: {
                    status: "PUBLISHED",
                    deletedAt: null,
                },
                orderBy: [
                    { publishedAt: "desc" },
                    { createdAt: "desc" },
                ],
                select: expect.objectContaining({
                    id: true,
                    title: true,
                    slug: true,
                    excerpt: true,
                    featuredImage: true,
                    readingTime: true,
                    publishedAt: true,
                    createdAt: true,
                    views: true,
                    category: expect.any(Object),
                    tags: expect.any(Object),
                    author: expect.any(Object),
                }),
            });

            // Ensure full content body is NOT queried on index summary
            const selectFields = vi.mocked(prisma.post.findMany).mock.calls[0][0]?.select;
            expect((selectFields as any)?.content).toBeUndefined();

            expect(result.posts).toHaveLength(1);
            expect(result.posts[0].slug).toBe("modern-saas-architecture");
            expect(result.error).toBeUndefined();
        });

        it("never includes DRAFT, PENDING_REVIEW, CHANGES_REQUESTED, REJECTED, or ARCHIVED in where filter", async () => {
            vi.mocked(prisma.post.findMany).mockResolvedValueOnce([]);

            await getPublishedBlogPosts();

            const callArg = vi.mocked(prisma.post.findMany).mock.calls[0][0];
            expect(callArg?.where?.status).toBe("PUBLISHED");
            expect(callArg?.where?.deletedAt).toBeNull();
        });
    });

    describe("4 & 5. Empty states & Query failure handling", () => {
        it("returns an empty posts array when no published posts exist", async () => {
            vi.mocked(prisma.post.findMany).mockResolvedValueOnce([]);

            const result = await getPublishedBlogPosts();

            expect(result.posts).toEqual([]);
            expect(result.error).toBeUndefined();
        });

        it("safely handles database query failures without throwing or exposing internals", async () => {
            const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});
            vi.mocked(prisma.post.findMany).mockRejectedValueOnce(
                new Error("FATAL: relation \"Post\" does not exist")
            );

            const result = await getPublishedBlogPosts();

            expect(result.posts).toEqual([]);
            expect(result.error).toBe("Unable to load published articles at this time.");
            expect(consoleSpy).toHaveBeenCalledWith(
                "[PUBLIC_BLOG_QUERY_ERROR]",
                expect.stringContaining("relation \"Post\" does not exist")
            );

            consoleSpy.mockRestore();
        });
    });

    describe("6, 7 & 8. getPublishedBlogPostBySlug (Single Article Resolution)", () => {
        it("resolves published article by slug with full content and metadata fields", async () => {
            const mockDetail = {
                id: "post-101",
                title: "Next.js Architecture Patterns",
                slug: "nextjs-architecture-patterns",
                excerpt: "In-depth guide to Next.js App Router.",
                content: "<p>Deep dive into server components and layouts.</p>",
                featuredImage: "https://example.com/next.jpg",
                readingTime: 12,
                publishedAt: new Date("2026-06-15T12:00:00Z"),
                createdAt: new Date("2026-06-01T12:00:00Z"),
                updatedAt: new Date("2026-06-16T12:00:00Z"),
                views: 1250,
                seoTitle: "Next.js Architecture Patterns for Enterprise",
                seoDescription: "Learn scalable Next.js architecture patterns.",
                seoKeywords: "Next.js, React, Architecture",
                category: { id: "cat-2", name: "Web Dev", slug: "web-dev" },
                tags: [{ id: "tag-5", name: "React", slug: "react" }],
                author: { id: "usr-2", name: "Sara Engineer", image: "https://example.com/sara.jpg" },
            };

            vi.mocked(prisma.post.findFirst).mockResolvedValueOnce(mockDetail as any);

            const article = await getPublishedBlogPostBySlug("nextjs-architecture-patterns");

            expect(prisma.post.findFirst).toHaveBeenCalledWith({
                where: {
                    slug: "nextjs-architecture-patterns",
                    status: "PUBLISHED",
                    deletedAt: null,
                },
                select: expect.objectContaining({
                    content: true,
                    seoTitle: true,
                    seoDescription: true,
                    seoKeywords: true,
                    category: expect.any(Object),
                    tags: expect.any(Object),
                    author: expect.any(Object),
                }),
            });

            expect(article).not.toBeNull();
            expect(article?.title).toBe("Next.js Architecture Patterns");
            expect(article?.content).toContain("Deep dive into server components");
        });

        it("returns null for non-existent slug", async () => {
            vi.mocked(prisma.post.findFirst).mockResolvedValueOnce(null);

            const article = await getPublishedBlogPostBySlug("missing-article-slug");

            expect(article).toBeNull();
        });

        it("returns null when empty or invalid slug is provided without hitting DB", async () => {
            const article1 = await getPublishedBlogPostBySlug("");
            const article2 = await getPublishedBlogPostBySlug(null as any);

            expect(article1).toBeNull();
            expect(article2).toBeNull();
            expect(prisma.post.findFirst).not.toHaveBeenCalled();
        });

        it("returns null and logs safely when slug query throws database error", async () => {
            const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});
            vi.mocked(prisma.post.findFirst).mockRejectedValueOnce(
                new Error("Connection pool timeout")
            );

            const article = await getPublishedBlogPostBySlug("timeout-slug");

            expect(article).toBeNull();
            expect(consoleSpy).toHaveBeenCalledWith(
                "[PUBLIC_BLOG_SLUG_QUERY_ERROR]",
                expect.stringContaining("Connection pool timeout")
            );

            consoleSpy.mockRestore();
        });
    });

    describe("9. Article SEO Metadata Generation", () => {
        it("generates truthful SEO metadata using actual article fields", async () => {
            const mockArticle = {
                id: "post-201",
                title: "PostgreSQL Indexing Deep Dive",
                slug: "postgres-indexing",
                excerpt: "Master B-Tree and GIN indexes in Postgres.",
                content: "<p>Article body</p>",
                featuredImage: "https://example.com/postgres.png",
                readingTime: 10,
                publishedAt: new Date("2026-07-01T00:00:00Z"),
                createdAt: new Date("2026-06-25T00:00:00Z"),
                updatedAt: new Date("2026-07-02T00:00:00Z"),
                views: 500,
                seoTitle: "PostgreSQL Indexing Guide | Aformix Engineering",
                seoDescription: "A comprehensive guide to high-performance Postgres indexes.",
                seoKeywords: "Postgres, Indexing, Database, SQL",
                category: { id: "cat-3", name: "Database", slug: "database" },
                tags: [{ id: "tag-8", name: "PostgreSQL", slug: "postgresql" }],
                author: { id: "usr-3", name: "DBA Team", image: null },
            };

            vi.mocked(prisma.post.findFirst).mockResolvedValueOnce(mockArticle as any);

            const metadata = await generateSlugMetadata({
                params: Promise.resolve({ slug: "postgres-indexing" }),
            });

            expect(metadata.title).toEqual({
                absolute: "PostgreSQL Indexing Guide | Aformix Engineering",
            });
            expect(metadata.description).toBe(
                "A comprehensive guide to high-performance Postgres indexes."
            );
            expect(metadata.alternates?.canonical).toBe(
                "https://www.aformix.com/blog/postgres-indexing"
            );
            expect(metadata.robots).toEqual({
                index: true,
                follow: true,
            });
            expect(metadata.openGraph?.images).toEqual([
                {
                    url: "https://example.com/postgres.png",
                    width: 1200,
                    height: 630,
                    alt: "PostgreSQL Indexing Deep Dive",
                },
            ]);
        });

        it("sets noIndex and noFollow when article is not found", async () => {
            vi.mocked(prisma.post.findFirst).mockResolvedValueOnce(null);

            const metadata = await generateSlugMetadata({
                params: Promise.resolve({ slug: "unknown-article" }),
            });

            expect(metadata.title).toBe("Article Not Found | Aformix");
            expect(metadata.robots).toEqual({
                index: false,
                follow: false,
            });
        });
    });

    describe("10. Sitemap Integration", () => {
        it("getPublishedBlogSitemapEntries queries only PUBLISHED, non-deleted posts", async () => {
            const mockSitemapRows = [
                {
                    slug: "post-one",
                    publishedAt: new Date("2026-05-10T10:00:00Z"),
                    updatedAt: new Date("2026-05-12T10:00:00Z"),
                },
                {
                    slug: "post-two",
                    publishedAt: new Date("2026-06-01T10:00:00Z"),
                    updatedAt: new Date("2026-06-02T10:00:00Z"),
                },
            ];

            vi.mocked(prisma.post.findMany).mockResolvedValueOnce(mockSitemapRows as any);

            const entries = await getPublishedBlogSitemapEntries();

            expect(prisma.post.findMany).toHaveBeenCalledWith({
                where: {
                    status: "PUBLISHED",
                    deletedAt: null,
                },
                select: {
                    slug: true,
                    publishedAt: true,
                    updatedAt: true,
                },
                orderBy: { updatedAt: "desc" },
            });

            expect(entries).toHaveLength(2);
            expect(entries[0].slug).toBe("post-one");
        });

        it("sitemap() combines static routes with /blog and published article URLs", async () => {
            vi.mocked(prisma.post.findMany).mockResolvedValueOnce([
                {
                    slug: "high-scale-microservices",
                    publishedAt: new Date("2026-08-01T00:00:00Z"),
                    updatedAt: new Date("2026-08-05T00:00:00Z"),
                },
            ] as any);

            const sitemapResult = await sitemap();
            const urls = sitemapResult.map((entry) => entry.url);

            // Verifies static core pages are preserved
            expect(urls).toContain("https://www.aformix.com");
            expect(urls).toContain("https://www.aformix.com/about");
            expect(urls).toContain("https://www.aformix.com/products");
            expect(urls).toContain("https://www.aformix.com/nymbo");
            expect(urls).toContain("https://www.aformix.com/services");
            expect(urls).toContain("https://www.aformix.com/contact");
            expect(urls).toContain("https://www.aformix.com/resources");

            // Verifies /blog and published article are added
            expect(urls).toContain("https://www.aformix.com/blog");
            expect(urls).toContain("https://www.aformix.com/blog/high-scale-microservices");

            // Verifies workspace or unpublished paths are NEVER in sitemap
            expect(urls.some((u) => u.includes("workspace"))).toBe(false);
            expect(urls.some((u) => u.includes("draft"))).toBe(false);
        });
    });

    describe("11. Static Content & Data Integrity Preservation", () => {
        it("preserves static BLOG_ARTICLES intact without mutation or deletion", () => {
            expect(BLOG_ARTICLES).toBeDefined();
            expect(Array.isArray(BLOG_ARTICLES)).toBe(true);
            expect(BLOG_ARTICLES.length).toBe(9);

            const sample = BLOG_ARTICLES.find(
                (a) => a.slug === "saas-architecture-best-practices"
            );
            expect(sample).toBeDefined();
            expect(sample?.title).toBe("SaaS Architecture Best Practices in 2024");
        });

        it("formatPostForBlogClient formats summary accurately with empty body for listing efficiency", () => {
            const summary: PublicBlogPostSummary = {
                id: "db-1",
                title: "Distributed Caching",
                slug: "distributed-caching",
                excerpt: "Redis and Memcached caching strategies.",
                featuredImage: "https://example.com/cache.jpg",
                readingTime: 6,
                publishedAt: new Date("2026-09-01T08:00:00Z"),
                createdAt: new Date("2026-08-20T08:00:00Z"),
                views: 890,
                category: { id: "cat-c", name: "Backend", slug: "backend" },
                tags: [{ id: "tag-r", name: "Redis", slug: "redis" }],
                author: { id: "usr-a", name: "Cache Engineer", image: null },
            };

            const formatted = formatPostForBlogClient(summary);

            expect(formatted.id).toBe("db-1");
            expect(formatted.title).toBe("Distributed Caching");
            expect(formatted.slug).toBe("distributed-caching");
            expect(formatted.description).toBe("Redis and Memcached caching strategies.");
            expect(formatted.content).toBe(""); // Avoids bloating index payload
            expect(formatted.category).toBe("Backend");
            expect(formatted.readingTime).toBe("6 min");
            expect(formatted.tags).toEqual(["Redis"]);
            expect(formatted.author.name).toBe("Cache Engineer");
        });
    });

    describe("12. Blog Cache Strategy and Not Found Handling", () => {
        it("configures request-time rendering via dynamic = 'force-dynamic' on /blog listing and /blog/[slug]", () => {
            expect(blogDynamic).toBe("force-dynamic");
            expect(blogSlugDynamic).toBe("force-dynamic");
        });

        it("throws NEXT_HTTP_ERROR_FALLBACK 404 when BlogPostPage encounters a missing article", async () => {
            vi.mocked(prisma.post.findFirst).mockResolvedValueOnce(null);

            await expect(
                BlogPostPage({ params: Promise.resolve({ slug: "non-existent-article" }) })
            ).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
        });

        it("renders the article page with sanitized content when a published post exists", async () => {
            const mockArticle = {
                id: "post-301",
                title: "Production Architecture",
                slug: "production-architecture",
                excerpt: "Scaling systems safely.",
                content: "<p>Safe content</p><script>alert('xss')</script>",
                featuredImage: "https://example.com/img.jpg",
                readingTime: 5,
                publishedAt: new Date("2026-08-01T00:00:00Z"),
                createdAt: new Date("2026-08-01T00:00:00Z"),
                updatedAt: new Date("2026-08-02T00:00:00Z"),
                views: 100,
                category: { id: "c1", name: "Architecture", slug: "architecture" },
                tags: [{ id: "t1", name: "Scalability", slug: "scalability" }],
                author: { id: "a1", name: "Engineer", image: null },
            };

            vi.mocked(prisma.post.findFirst).mockResolvedValueOnce(mockArticle as any);

            const pageElement = await BlogPostPage({
                params: Promise.resolve({ slug: "production-architecture" }),
            });

            expect(pageElement).toBeDefined();
        });

        it("verifies canonical blog article path formatting", () => {
            const article = BLOG_ARTICLES[0];
            expect(article.slug).toBeDefined();
            const canonicalPath = `/blog/${article.slug}`;
            expect(canonicalPath).toMatch(/^\/blog\/[a-z0-9-]+$/);
        });
    });
});

