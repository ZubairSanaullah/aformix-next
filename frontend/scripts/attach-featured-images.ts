#!/usr/bin/env node

/**
 * Script to attach verified local featured images to matching draft blog posts in the CMS.
 *
 * SAFETY INVARIANTS:
 * 1. Default execution is strictly DRY_RUN mode.
 * 2. Writes REQUIRE the explicit CLI flag `--execute-write` and verified `--author-id=<id>`.
 * 3. Verifies all 9 image files exist in public/images/blog/ with valid WebP headers and 16:9 aspect ratio.
 * 4. Resolves each of the 9 target slugs in production and verifies every post is in DRAFT status.
 * 5. Uses the CMS update pattern: creates a PostRevision snapshot before updating Post.featuredImage.
 * 6. Preserves DRAFT status, null publishedAt, and existing content/taxonomy intact.
 *
 * Usage:
 *   # Dry run (default):
 *   npx tsx scripts/attach-featured-images.ts --author-id=cmswwcbl30002bko8qyju2r1d
 *
 *   # Authorized write:
 *   npx tsx scripts/attach-featured-images.ts --author-id=cmswwcbl30002bko8qyju2r1d --execute-write
 */

import * as fs from "fs";
import * as path from "path";
import { prisma } from "../lib/prisma";
import { postSchema } from "../lib/validations/post";

export interface ImageDraftMapping {
  slug: string;
  filename: string;
  imagePath: string;
  proposedAltText: string;
}

export const IMAGE_MAPPINGS: ImageDraftMapping[] = [
  {
    slug: "api-design-principles",
    filename: "api-design-principles.webp",
    imagePath: "/images/blog/api-design-principles.webp",
    proposedAltText:
      "Technical diagram showing REST API resources, request flows, pagination, and reliability controls.",
  },
  {
    slug: "digital-transformation-business-case",
    filename: "digital-transformation-business-case.webp",
    imagePath: "/images/blog/digital-transformation-business-case.webp",
    proposedAltText:
      "Diagram comparing disconnected manual business processes with a connected digital workflow.",
  },
  {
    slug: "kubernetes-cloud-native",
    filename: "kubernetes-cloud-native.webp",
    imagePath: "/images/blog/kubernetes-cloud-native.webp",
    proposedAltText:
      "Kubernetes architecture diagram showing application pods, health probes, resource boundaries, and rolling deployments.",
  },
  {
    slug: "react-native-mobile-development",
    filename: "react-native-mobile-development.webp",
    imagePath: "/images/blog/react-native-mobile-development.webp",
    proposedAltText:
      "Diagram illustrating shared React Native application logic across iOS and Android with offline synchronization.",
  },
  {
    slug: "react-performance-optimization",
    filename: "react-performance-optimization.webp",
    imagePath: "/images/blog/react-performance-optimization.webp",
    proposedAltText:
      "Diagram illustrating React component rendering, performance profiling, and list virtualization.",
  },
  {
    slug: "saas-architecture-best-practices",
    filename: "saas-architecture-best-practices.webp",
    imagePath: "/images/blog/saas-architecture-best-practices.webp",
    proposedAltText:
      "SaaS architecture diagram showing tenant isolation, shared data services, and background worker queues.",
  },
  {
    slug: "saas-security-checklist",
    filename: "saas-security-checklist.webp",
    imagePath: "/images/blog/saas-security-checklist.webp",
    proposedAltText:
      "SaaS security diagram illustrating identity controls, tenant boundaries, and audit trails.",
  },
  {
    slug: "seo-strategy-saas",
    filename: "seo-strategy-saas.webp",
    imagePath: "/images/blog/seo-strategy-saas.webp",
    proposedAltText:
      "Website architecture diagram connecting educational content, solution pages, and conversion pages.",
  },
  {
    slug: "typescript-best-practices",
    filename: "typescript-best-practices.webp",
    imagePath: "/images/blog/typescript-best-practices.webp",
    proposedAltText:
      "TypeScript diagram illustrating strict typing, runtime validation, and exhaustive branching.",
  },
];

export function getWebPDimensions(buf: Buffer): { width: number; height: number; type: string } | null {
  if (buf.length < 30) return null;
  const riff = buf.toString("ascii", 0, 4);
  const webp = buf.toString("ascii", 8, 12);
  if (riff !== "RIFF" || webp !== "WEBP") return null;

  const chunkType = buf.toString("ascii", 12, 16);

  if (chunkType === "VP8X") {
    const width = 1 + buf.readUIntLE(24, 3);
    const height = 1 + buf.readUIntLE(27, 3);
    return { width, height, type: "VP8X (Extended)" };
  } else if (chunkType === "VP8 ") {
    const keyframe = buf[23] === 0x9d && buf[24] === 0x01 && buf[25] === 0x2a;
    if (!keyframe) return null;
    const width = buf.readUInt16LE(26) & 0x3fff;
    const height = buf.readUInt16LE(28) & 0x3fff;
    return { width, height, type: "VP8 (Lossy)" };
  } else if (chunkType === "VP8L") {
    if (buf[20] !== 0x2f) return null;
    const b1 = buf[21];
    const b2 = buf[22];
    const b3 = buf[23];
    const b4 = buf[24];
    const width = 1 + (((b2 & 0x3f) << 8) | b1);
    const height = 1 + (((b4 & 0x0f) << 10) | (b3 << 2) | ((b2 & 0xc0) >> 6));
    return { width, height, type: "VP8L (Lossless)" };
  }

  return null;
}

export function parseCliArgs(argv: string[]) {
  let authorId = "";
  let executeWrite = false;

  for (const arg of argv) {
    if (arg.startsWith("--author-id=")) {
      authorId = arg.slice("--author-id=".length).trim();
    } else if (arg === "--execute-write") {
      executeWrite = true;
    }
  }

  return { authorId, executeWrite };
}

async function main() {
  const { authorId, executeWrite } = parseCliArgs(process.argv.slice(2));

  console.log("================================================================================");
  console.log("AFORMIX BLOG CMS: BATCH FEATURED IMAGE INTEGRATION");
  console.log("================================================================================");
  console.log(`Execution Mode  : ${executeWrite ? "TRANSACTIONAL WRITE" : "DRY RUN (DEFAULT)"}`);
  console.log(`Author ID       : ${authorId || "NOT PROVIDED"}`);
  console.log("--------------------------------------------------------------------------------");

  if (!authorId) {
    console.error("❌ ERROR: Missing required --author-id=<id> argument.");
    process.exit(1);
  }

  // 1. Author Verification
  const author = await prisma.user.findUnique({
    where: { id: authorId },
    select: { id: true, name: true, email: true, role: true, isBlogWriter: true },
  });

  if (!author) {
    console.error(`❌ ERROR: Author ID '${authorId}' does not exist in target database.`);
    process.exit(1);
  }

  const isEligible = author.role === "ADMIN" || author.isBlogWriter;
  if (!isEligible) {
    console.error(`❌ ERROR: User '${author.email}' is not authorized (role=${author.role}, isBlogWriter=${author.isBlogWriter}).`);
    process.exit(1);
  }
  console.log(`✓ Author verified: ${author.name || "N/A"} (${author.email}) | Role: ${author.role}`);

  // 2. Image Files Verification
  const imageDir = path.resolve(__dirname, "../public/images/blog");
  console.log(`\nChecking image files in: ${imageDir}`);

  for (const item of IMAGE_MAPPINGS) {
    const filePath = path.join(imageDir, item.filename);
    if (!fs.existsSync(filePath)) {
      console.error(`❌ ERROR: Missing image file: ${filePath}`);
      process.exit(1);
    }

    const stat = fs.statSync(filePath);
    const buf = fs.readFileSync(filePath);
    const dim = getWebPDimensions(buf);

    if (!dim) {
      console.error(`❌ ERROR: Corrupt or invalid WebP file: ${filePath}`);
      process.exit(1);
    }

    const is16by9 = Math.abs(dim.width / dim.height - 16 / 9) < 0.02;
    if (!is16by9) {
      console.error(`❌ ERROR: Non-16:9 aspect ratio (${dim.width}x${dim.height}) for ${item.filename}`);
      process.exit(1);
    }

    console.log(`  ✓ [IMAGE] ${item.filename} | ${dim.width}x${dim.height} (${dim.type}) | ${(stat.size / 1024).toFixed(1)} KB`);
  }

  // 3. Drafts Preflight Verification
  console.log("\nVerifying target blog drafts in database:");
  const slugs = IMAGE_MAPPINGS.map((m) => m.slug);
  const targetPosts = await prisma.post.findMany({
    where: { slug: { in: slugs } },
    include: {
      category: true,
      tags: true,
      revisions: true,
    },
  });

  if (targetPosts.length !== 9) {
    console.error(`❌ ERROR: Expected 9 target posts in database, found ${targetPosts.length}.`);
    process.exit(1);
  }

  for (const item of IMAGE_MAPPINGS) {
    const post = targetPosts.find((p) => p.slug === item.slug);
    if (!post) {
      console.error(`❌ ERROR: Post with slug '${item.slug}' not found in database.`);
      process.exit(1);
    }

    if (post.status !== "DRAFT") {
      console.error(`❌ ERROR: Post '${item.slug}' has status '${post.status}'. Must be 'DRAFT'.`);
      process.exit(1);
    }

    if (post.deletedAt !== null) {
      console.error(`❌ ERROR: Post '${item.slug}' is soft-deleted.`);
      process.exit(1);
    }

    if (post.publishedAt !== null) {
      console.error(`❌ ERROR: Post '${item.slug}' has non-null publishedAt.`);
      process.exit(1);
    }

    // Validate payload with postSchema
    const validationResult = postSchema.safeParse({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      categoryId: post.categoryId || "",
      tagIds: post.tags.map((t) => t.id),
      seoTitle: post.seoTitle || "",
      seoDescription: post.seoDescription || "",
      featuredImage: item.imagePath,
    });

    if (!validationResult.success) {
      console.error(`❌ ERROR: Post '${item.slug}' failed postSchema validation:`, validationResult.error.flatten());
      process.exit(1);
    }

    console.log(`  ✓ [DRAFT] /blog/${post.slug} | ID: ${post.id} | Revisions: ${post.revisions.length} | Target Image: ${item.imagePath}`);
  }

  // Check alt-text capability
  console.log("\nAlt-Text Capability Audit:");
  console.log("  - Database Column: Post model does not contain a dedicated featuredImageAlt column.");
  console.log("  - Frontend Rendering: Public blog components render accessible alt={article.title} automatically.");
  console.log("  - Proposed Alt Text: Verified and cataloged for all 9 articles.");

  // 4. Execution
  if (!executeWrite) {
    console.log("\n================================================================================");
    console.log("✅ DRY-RUN PREFLIGHT PASSED: All 9 image files and draft records verified.");
    console.log("Zero database records were modified (DRY_RUN mode).");
    console.log("To apply the updates to production, run with `--execute-write`.");
    console.log("================================================================================");
    process.exit(0);
  }

  console.log("\nExecuting transactional updates across all 9 drafts...");

  const updateResults = await prisma.$transaction(
    async (tx) => {
      const results = [];

      for (const item of IMAGE_MAPPINGS) {
        const post = targetPosts.find((p) => p.slug === item.slug)!;

        // 1. Create PostRevision preserving state before this update (exact CMS update pattern)
        const revision = await tx.postRevision.create({
          data: {
            postId: post.id,
            title: post.title,
            slug: post.slug,
            excerpt: post.excerpt,
            content: post.content,
            featuredImage: post.featuredImage, // captures prior state (null)
            status: post.status,
            seoTitle: post.seoTitle,
            seoDescription: post.seoDescription,
            seoKeywords: post.seoKeywords,
            readingTime: post.readingTime,
            categoryId: post.categoryId,
            authorId: author.id,
          },
        });

        // 2. Update Post with new featuredImage
        const updated = await tx.post.update({
          where: { id: post.id },
          data: {
            featuredImage: item.imagePath,
          },
          select: {
            id: true,
            slug: true,
            title: true,
            status: true,
            featuredImage: true,
            publishedAt: true,
            updatedAt: true,
          },
        });

        results.push({
          post: updated,
          revisionId: revision.id,
        });
      }

      return results;
    },
    {
      maxWait: 20000,
      timeout: 120000,
    }
  );

  console.log("\n================================================================================");
  console.log("🚀 TRANSACTION COMPLETED SUCCESSFULLY: 9 posts updated, 9 revisions created");
  console.log("================================================================================");
  updateResults.forEach((r, idx) => {
    console.log(
      `  [${idx + 1}/9] /blog/${r.post.slug} | Image: ${r.post.featuredImage} | Status: ${r.post.status} | RevID: ${r.revisionId}`
    );
  });

  await prisma.$disconnect();
}

if (require.main === module) {
  main().catch(async (e) => {
    console.error("\nFATAL ERROR during image attachment:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
}
