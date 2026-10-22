import { prisma } from "@/lib/prisma";
import type { BlogArticle } from "@/constants/blogData";

export interface PublicBlogPostSummary {
    id: string;
    title: string;
    slug: string;
    excerpt: string | null;
    featuredImage: string | null;
    readingTime: number;
    publishedAt: Date | null;
    createdAt: Date;
    views: number;
    category: {
        id: string;
        name: string;
        slug: string;
    } | null;
    tags: {
        id: string;
        name: string;
        slug: string;
    }[];
    author: {
        id: string;
        name: string | null;
        image: string | null;
    } | null;
}

export interface PublicBlogPostDetail extends PublicBlogPostSummary {
    content: string;
    seoTitle: string | null;
    seoDescription: string | null;
    seoKeywords: string | null;
    updatedAt: Date;
}

export interface GetPublishedBlogPostsResult {
    posts: PublicBlogPostSummary[];
    error?: string;
}

/**
 * Retrieves all published, non-deleted blog posts for the public blog index.
 * Strictly filters out drafts, review states, archived, and soft-deleted content.
 * Selects only necessary fields without retrieving large full-content bodies for cards.
 */
export async function getPublishedBlogPosts(): Promise<GetPublishedBlogPostsResult> {
    try {
        const posts = await prisma.post.findMany({
            where: {
                status: "PUBLISHED",
                deletedAt: null,
            },
            orderBy: [
                { publishedAt: "desc" },
                { createdAt: "desc" },
            ],
            select: {
                id: true,
                title: true,
                slug: true,
                excerpt: true,
                featuredImage: true,
                readingTime: true,
                publishedAt: true,
                createdAt: true,
                views: true,
                category: {
                    select: {
                        id: true,
                        name: true,
                        slug: true,
                    },
                },
                tags: {
                    select: {
                        id: true,
                        name: true,
                        slug: true,
                    },
                },
                author: {
                    select: {
                        id: true,
                        name: true,
                        image: true,
                    },
                },
            },
        });

        return { posts };
    } catch (error) {
        console.error(
            "[PUBLIC_BLOG_QUERY_ERROR]",
            error instanceof Error ? error.message : "Database query failed"
        );
        return {
            posts: [],
            error: "Unable to load published articles at this time.",
        };
    }
}

/**
 * Retrieves a single published, non-deleted article by its unique slug.
 * Returns null if the article does not exist, is in draft/review/archived status,
 * or is soft-deleted.
 */
export async function getPublishedBlogPostBySlug(
    slug: string
): Promise<PublicBlogPostDetail | null> {
    if (!slug || typeof slug !== "string") {
        return null;
    }

    try {
        const post = await prisma.post.findFirst({
            where: {
                slug,
                status: "PUBLISHED",
                deletedAt: null,
            },
            select: {
                id: true,
                title: true,
                slug: true,
                excerpt: true,
                content: true,
                featuredImage: true,
                readingTime: true,
                publishedAt: true,
                createdAt: true,
                updatedAt: true,
                views: true,
                seoTitle: true,
                seoDescription: true,
                seoKeywords: true,
                category: {
                    select: {
                        id: true,
                        name: true,
                        slug: true,
                    },
                },
                tags: {
                    select: {
                        id: true,
                        name: true,
                        slug: true,
                    },
                },
                author: {
                    select: {
                        id: true,
                        name: true,
                        image: true,
                    },
                },
            },
        });

        return post;
    } catch (error) {
        console.error(
            "[PUBLIC_BLOG_SLUG_QUERY_ERROR]",
            error instanceof Error ? error.message : "Database query failed"
        );
        return null;
    }
}

/**
 * Retrieves slugs and last-modified dates of all published articles for sitemap generation.
 */
export async function getPublishedBlogSitemapEntries(): Promise<
    { slug: string; lastModified: Date }[]
> {
    try {
        const posts = await prisma.post.findMany({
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

        return posts.map((p) => ({
            slug: p.slug,
            lastModified: p.updatedAt || p.publishedAt || new Date(),
        }));
    } catch (error) {
        console.error(
            "[SITEMAP_BLOG_QUERY_ERROR]",
            error instanceof Error ? error.message : "Sitemap query failed"
        );
        return [];
    }
}

/**
 * Transforms a database post summary into the BlogArticle format expected by
 * the public blog UI components.
 */
export function formatPostForBlogClient(post: PublicBlogPostSummary): BlogArticle {
    const pubDate = post.publishedAt || post.createdAt;
    const formattedDate = new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    }).format(new Date(pubDate));

    return {
        id: post.id,
        title: post.title,
        description: post.excerpt || "",
        content: "", // Full content omitted on index listings
        category: post.category?.name || "General",
        image:
            post.featuredImage ||
            "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=500&fit=crop",
        author: {
            name: post.author?.name || "Aformix",
            avatar: post.author?.image || undefined,
        },
        publishDate: formattedDate,
        readingTime: `${post.readingTime || 1} min`,
        views: post.views || 0,
        featured: false,
        slug: post.slug,
        tags: post.tags?.map((t) => t.name) || [],
        reactions: {
            likes: 0,
            comments: 0,
            shares: 0,
        },
    };
}
