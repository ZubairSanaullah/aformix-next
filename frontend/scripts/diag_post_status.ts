/**
 * READ-ONLY diagnostic: check post status in production DB.
 * Run from frontend/ directory.
 */
import { prisma } from "../lib/prisma";

async function main() {
  try {
    // Check if DATABASE_URL is set (without printing it)
    const hasDbUrl = !!process.env.DATABASE_URL;
    console.log(`DATABASE_URL set: ${hasDbUrl}`);
    
    // 1. Count all posts by status
    const statusCounts = await prisma.post.groupBy({
      by: ["status"],
      _count: { id: true },
    });
    console.log("\n--- Post counts by status ---");
    for (const s of statusCounts) {
      console.log(`  ${s.status}: ${s._count.id}`);
    }
    
    // 2. Find the specific article
    const article = await prisma.post.findFirst({
      where: { slug: "api-design-principles" },
      select: {
        id: true,
        title: true,
        slug: true,
        status: true,
        publishedAt: true,
        deletedAt: true,
        createdAt: true,
        updatedAt: true,
        featuredImage: true,
        seoTitle: true,
        seoDescription: true,
        seoKeywords: true,
        readingTime: true,
        views: true,
        authorId: true,
        categoryId: true,
      },
    });
    
    if (!article) {
      console.log("\n--- Article 'api-design-principles' NOT FOUND ---");
    } else {
      console.log("\n--- Article 'api-design-principles' ---");
      console.log(`  id: ${article.id}`);
      console.log(`  title: ${article.title}`);
      console.log(`  status: ${article.status}`);
      console.log(`  publishedAt: ${article.publishedAt}`);
      console.log(`  deletedAt: ${article.deletedAt}`);
      console.log(`  createdAt: ${article.createdAt}`);
      console.log(`  updatedAt: ${article.updatedAt}`);
      console.log(`  featuredImage set: ${!!article.featuredImage}`);
      console.log(`  seoTitle: ${article.seoTitle}`);
      console.log(`  seoDescription set: ${!!article.seoDescription}`);
      console.log(`  seoKeywords: ${article.seoKeywords}`);
      console.log(`  readingTime: ${article.readingTime}`);
      console.log(`  views: ${article.views}`);
      console.log(`  authorId: ${article.authorId}`);
      console.log(`  categoryId: ${article.categoryId}`);
    }
    
    // 3. List all PUBLISHED posts
    const publishedPosts = await prisma.post.findMany({
      where: { status: "PUBLISHED", deletedAt: null },
      select: { slug: true, publishedAt: true, title: true },
    });
    console.log("\n--- PUBLISHED posts (deletedAt=null) ---");
    if (publishedPosts.length === 0) {
      console.log("  NONE");
    }
    for (const p of publishedPosts) {
      console.log(`  ${p.slug} | publishedAt: ${p.publishedAt} | title: ${p.title}`);
    }
    
    // 4. Check tags relation for the article
    if (article) {
      const withRelations = await prisma.post.findFirst({
        where: { slug: "api-design-principles" },
        select: {
          tags: { select: { id: true, name: true } },
          category: { select: { id: true, name: true } },
          author: { select: { id: true, name: true } },
        },
      });
      console.log("\n--- Relations for 'api-design-principles' ---");
      console.log(`  tags: ${JSON.stringify(withRelations?.tags)}`);
      console.log(`  category: ${JSON.stringify(withRelations?.category)}`);
      console.log(`  author name: ${withRelations?.author?.name}`);
    }
    
    // 5. Try the exact query from getPublishedBlogPostBySlug to reproduce
    console.log("\n--- Reproducing getPublishedBlogPostBySlug query ---");
    const reproQuery = await prisma.post.findFirst({
      where: {
        slug: "api-design-principles",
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
          select: { id: true, name: true, slug: true },
        },
        tags: {
          select: { id: true, name: true, slug: true },
        },
        author: {
          select: { id: true, name: true, image: true },
        },
      },
    });
    
    if (!reproQuery) {
      console.log("  RESULT: null (post not found with status=PUBLISHED, deletedAt=null)");
    } else {
      console.log(`  RESULT: found (id=${reproQuery.id}, title='${reproQuery.title}')`);
      console.log(`  content length: ${reproQuery.content?.length || 0}`);
      console.log(`  tags count: ${reproQuery.tags?.length || 0}`);
    }
    
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error("Fatal:", e.message);
  process.exit(1);
});
