/**
 * Attach the household checklist featured image to ONE existing post (draft or published).
 * Dry run by default. Writes only with --execute-write.
 *
 *   npx tsx scripts/attach-single-featured-image.ts --slug=<slug> --author-id=<id>
 *   npx tsx scripts/attach-single-featured-image.ts --slug=<slug> --author-id=<id> --execute-write
 */

import * as fs from "fs";
import * as path from "path";
import { prisma } from "../lib/prisma";
import { getWebPDimensions, parseCliArgs } from "./attach-featured-images";

const FILENAME = "household-bills-renewals-checklist.webp";
const IMAGE_PATH = `/images/blog/${FILENAME}`;

async function main() {
  const argv = process.argv.slice(2);
  const { authorId, executeWrite } = parseCliArgs(argv);
  const slug = argv.find((a) => a.startsWith("--slug="))?.slice("--slug=".length).trim();

  if (!slug || !authorId) throw new Error("Both --slug=<slug> and --author-id=<id> are required.");

  const author = await prisma.user.findUnique({
    where: { id: authorId },
    select: { id: true, role: true, isBlogWriter: true },
  });
  if (!author || !(author.role === "ADMIN" || author.isBlogWriter)) {
    throw new Error("Author not found or not allowed to edit the blog.");
  }

  const filePath = path.resolve(__dirname, "../public/images/blog", FILENAME);
  if (!fs.existsSync(filePath)) throw new Error(`Missing image file: ${filePath}`);
  const dim = getWebPDimensions(fs.readFileSync(filePath));
  if (!dim || Math.abs(dim.width / dim.height - 16 / 9) >= 0.02) {
    throw new Error("Image must be a valid 16:9 WebP.");
  }

  const post = await prisma.post.findUnique({ where: { slug } });
  if (!post || post.deletedAt !== null) throw new Error(`No active post with slug '${slug}'.`);

  console.log(`Post    : ${post.title} [${post.status}]`);
  console.log(`Current : ${post.featuredImage ?? "none"}`);
  console.log(`New     : ${IMAGE_PATH}`);

  if (!executeWrite) {
    console.log("DRY RUN: nothing was changed.");
    return;
  }

  await prisma.$transaction([
    // Snapshot of the post before the change
    prisma.postRevision.create({
      data: {
        postId: post.id,
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        featuredImage: post.featuredImage,
        status: post.status,
        seoTitle: post.seoTitle,
        seoDescription: post.seoDescription,
        seoKeywords: post.seoKeywords,
        readingTime: post.readingTime,
        categoryId: post.categoryId,
        authorId: author.id,
      },
    }),
    prisma.post.update({ where: { id: post.id }, data: { featuredImage: IMAGE_PATH } }),
  ]);

  console.log("Done: featured image updated.");
}

main()
  .catch((e) => {
    console.error(e.message ?? e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
