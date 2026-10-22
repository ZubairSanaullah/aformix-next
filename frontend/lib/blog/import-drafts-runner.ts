import fs from "fs";
import path from "path";
import { calculateReadingTime } from "./reading-time";

export const DEFAULT_PAYLOAD_PATH =
  "C:/Users/Imran/.gemini/antigravity-ide/brain/5f47f4dc-e8dd-4ec4-a3cc-14dc70de7b4a/scratch/cms_import_payload.json";

export interface PayloadCategory {
  name: string;
  slug: string;
}

export interface PayloadTag {
  name: string;
  slug: string;
}

export interface PayloadArticle {
  sourceFile: string;
  existingSlug: string;
  existingTitleInBlogData: string;
  proposedTitle: string;
  titleChanged: boolean;
  prismaPostFields: {
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    featuredImage: string | null;
    status: "DRAFT";
    seoTitle: string | null;
    seoDescription: string | null;
    seoKeywords: string | null;
    views: number;
    readingTime: number;
    publishedAt: null;
    submittedAt: null;
    reviewedAt: null;
    reviewerId: null;
    rejectionReason: null;
  };
  prismaRelations: {
    category: {
      targetModel: "Category";
      connectOrCreate: {
        where: { slug: string };
        create: { name: string; slug: string };
      };
    };
    tags: {
      targetModel: "Tag";
      connectOrCreate: Array<{
        where: { slug: string };
        create: { name: string; slug: string };
      }>;
    };
    author: {
      targetModel: "User";
      status: "UNRESOLVED";
      foreignKeyField: "authorId";
      note: string;
    };
  };
  contentMetrics: {
    characterCount: number;
    totalWordCount: number;
    proseWordCount: number;
    codeBlockCount: number;
    appReadingTimeMinutes: number;
    proseReadingTimeMinutes: number;
    frontmatterTargetMinutes: number;
  };
  duplicateHandling: {
    policy: "ABORT_ON_COLLISION";
    checkField: "Post.slug";
    actionIfFound: string;
  };
}

export interface ImportPayloadData {
  version: string;
  schemaTarget: string;
  totalArticles: number;
  authorBlockerStatus: string;
  duplicateSlugPolicy: string;
  articles: PayloadArticle[];
}

export interface ImportOptions {
  payloadPath?: string;
  authorId?: string;
  dryRun?: boolean;
  executeWrite?: boolean;
}

export interface ImportValidationIssue {
  slug?: string;
  field: string;
  message: string;
}

export interface ImportExecutionResult {
  success: boolean;
  mode: "DRY_RUN" | "TRANSACTIONAL_WRITE";
  totalArticles: number;
  author: {
    id: string;
    name: string | null;
    email: string;
    role: string;
    isBlogWriter: boolean;
  } | null;
  slugsChecked: string[];
  slugCollisions: string[];
  validationIssues: ImportValidationIssue[];
  importedPosts?: Array<{
    id: string;
    slug: string;
    title: string;
    status: string;
  }>;
  abortedReason?: string;
}

// Minimal Prisma interface required for the runner (enables complete offline mocking)
export interface ImportPrismaClient {
  user: {
    findUnique: (args: { where: { id: string } }) => Promise<{
      id: string;
      name: string | null;
      email: string;
      role: string;
      isBlogWriter: boolean;
    } | null>;
  };
  post: {
    findMany: (args: {
      where: { slug: { in: string[] } };
      select: { slug: true };
    }) => Promise<Array<{ slug: string }>>;
    create: (args: any) => Promise<any>;
  };
  postRevision: {
    create: (args: any) => Promise<any>;
  };
  $transaction: <T>(fn: (tx: any) => Promise<T>) => Promise<T>;
}

/**
 * Validates payload structure and data invariants offline.
 */
export function validatePayloadStructure(
  payload: ImportPayloadData
): ImportValidationIssue[] {
  const issues: ImportValidationIssue[] = [];

  if (!payload || !Array.isArray(payload.articles)) {
    issues.push({
      field: "articles",
      message: "Payload does not contain a valid articles array.",
    });
    return issues;
  }

  if (payload.articles.length === 0) {
    issues.push({
      field: "articles",
      message: "Payload articles array is empty.",
    });
    return issues;
  }

  const seenSlugs = new Set<string>();

  payload.articles.forEach((art, index) => {
    const slug = art.existingSlug;

    if (!slug || typeof slug !== "string") {
      issues.push({
        field: `articles[${index}].existingSlug`,
        message: "Article is missing existingSlug.",
      });
      return;
    }

    if (seenSlugs.has(slug)) {
      issues.push({
        slug,
        field: "existingSlug",
        message: `Duplicate slug '${slug}' detected within payload fixture.`,
      });
    }
    seenSlugs.add(slug);

    const f = art.prismaPostFields;
    if (!f) {
      issues.push({
        slug,
        field: "prismaPostFields",
        message: "Article is missing prismaPostFields.",
      });
      return;
    }

    // Status invariant
    if (f.status !== "DRAFT") {
      issues.push({
        slug,
        field: "status",
        message: `Status must strictly be 'DRAFT', got '${f.status}'.`,
      });
    }

    // Lifecycle timestamps invariant
    if (f.publishedAt !== null) {
      issues.push({
        slug,
        field: "publishedAt",
        message: "publishedAt must be null for imported drafts.",
      });
    }
    if (f.submittedAt !== null || f.reviewedAt !== null || f.reviewerId !== null) {
      issues.push({
        slug,
        field: "reviewLifecycle",
        message: "Review lifecycle fields must be null.",
      });
    }

    // Views invariant
    if (f.views !== 0) {
      issues.push({
        slug,
        field: "views",
        message: `Initial views must be 0, got ${f.views}.`,
      });
    }

    // Excerpt constraints (20-300 chars)
    if (!f.excerpt || f.excerpt.length < 20 || f.excerpt.length > 300) {
      issues.push({
        slug,
        field: "excerpt",
        message: `Excerpt length (${f.excerpt?.length || 0}) is out of schema bounds (20-300).`,
      });
    }

    // Content non-empty
    if (!f.content || f.content.trim().length === 0) {
      issues.push({
        slug,
        field: "content",
        message: "Article body content is empty.",
      });
    } else {
      // Reading time consistency
      const expectedRT = calculateReadingTime(f.content);
      if (f.readingTime !== expectedRT) {
        issues.push({
          slug,
          field: "readingTime",
          message: `Reading time mismatch: expected ${expectedRT} min based on application convention, got ${f.readingTime} min.`,
        });
      }
    }

    // Category and tags relational definitions
    if (!art.prismaRelations?.category?.connectOrCreate?.where?.slug) {
      issues.push({
        slug,
        field: "category",
        message: "Missing category connectOrCreate definition.",
      });
    }
    if (!Array.isArray(art.prismaRelations?.tags?.connectOrCreate)) {
      issues.push({
        slug,
        field: "tags",
        message: "Missing tags connectOrCreate array.",
      });
    }
  });

  return issues;
}

/**
 * Loads and validates the external JSON payload offline.
 */
export function loadAndValidatePayload(
  payloadPath = DEFAULT_PAYLOAD_PATH
): { payload: ImportPayloadData; issues: ImportValidationIssue[] } {
  const resolvedPath = path.resolve(payloadPath);

  if (!fs.existsSync(resolvedPath)) {
    throw new Error(`External payload file not found at path: ${resolvedPath}`);
  }

  const raw = fs.readFileSync(resolvedPath, "utf8");

  // Check for forbidden em dashes in payload file
  if (raw.includes("\u2014")) {
    throw new Error("Payload file contains forbidden em dash characters.");
  }

  const payload = JSON.parse(raw) as ImportPayloadData;
  const issues = validatePayloadStructure(payload);

  return { payload, issues };
}

/**
 * Validates author eligibility under workspace permission rules:
 * Author must exist and have isBlogWriter === true OR role === 'ADMIN'.
 */
export async function validateAuthorEligibility(
  prisma: ImportPrismaClient,
  authorId?: string
): Promise<{
  id: string;
  name: string | null;
  email: string;
  role: string;
  isBlogWriter: boolean;
}> {
  if (!authorId || authorId.trim() === "") {
    throw new Error(
      "Author ID is required. Please supply a verified User.id via --author-id=<id>."
    );
  }

  const user = await prisma.user.findUnique({
    where: { id: authorId.trim() },
  });

  if (!user) {
    throw new Error(`Target author with User.id '${authorId}' does not exist.`);
  }

  const isEligible = user.isBlogWriter === true || user.role === "ADMIN";
  if (!isEligible) {
    throw new Error(
      `User '${authorId}' (${user.email}) is not eligible: must have isBlogWriter=true or role='ADMIN'.`
    );
  }

  return user;
}

/**
 * Queries database for existing slug collisions.
 */
export async function checkSlugCollisions(
  prisma: ImportPrismaClient,
  slugs: string[]
): Promise<string[]> {
  const existing = await prisma.post.findMany({
    where: {
      slug: { in: slugs },
    },
    select: {
      slug: true,
    },
  });

  return existing.map((p) => p.slug);
}

/**
 * Orchestrates the dry-run validation or transactional batch import.
 */
export async function runEditorialImport(
  prisma: ImportPrismaClient,
  options: ImportOptions = {}
): Promise<ImportExecutionResult> {
  const isExplicitWrite = options.executeWrite === true && options.dryRun === false;
  const mode = isExplicitWrite ? "TRANSACTIONAL_WRITE" : "DRY_RUN";

  // 1. Offline payload load & structure check
  const { payload, issues } = loadAndValidatePayload(options.payloadPath);
  if (issues.length > 0) {
    return {
      success: false,
      mode,
      totalArticles: payload?.articles?.length || 0,
      author: null,
      slugsChecked: [],
      slugCollisions: [],
      validationIssues: issues,
      abortedReason: "Payload failed structural validation.",
    };
  }

  const slugs = payload.articles.map((a) => a.existingSlug);

  // 2. Author eligibility check
  let author: {
    id: string;
    name: string | null;
    email: string;
    role: string;
    isBlogWriter: boolean;
  } | null = null;

  try {
    author = await validateAuthorEligibility(prisma, options.authorId);
  } catch (err: any) {
    return {
      success: false,
      mode,
      totalArticles: payload.articles.length,
      author: null,
      slugsChecked: slugs,
      slugCollisions: [],
      validationIssues: issues,
      abortedReason: err.message,
    };
  }

  // 3. Slug collisions check
  const collisions = await checkSlugCollisions(prisma, slugs);
  if (collisions.length > 0) {
    return {
      success: false,
      mode,
      totalArticles: payload.articles.length,
      author,
      slugsChecked: slugs,
      slugCollisions: collisions,
      validationIssues: issues,
      abortedReason: `Slug collision detected for ${collisions.length} slug(s): [${collisions.join(
        ", "
      )}]. Aborting entire batch without overwriting.`,
    };
  }

  // 4. If in DRY_RUN mode, stop here and return success
  if (!isExplicitWrite) {
    return {
      success: true,
      mode: "DRY_RUN",
      totalArticles: payload.articles.length,
      author,
      slugsChecked: slugs,
      slugCollisions: [],
      validationIssues: [],
    };
  }

  // 5. Transactional write mode (only executed with explicit flag)
  const importedPosts = await prisma.$transaction(async (tx: any) => {
    const results: Array<{
      id: string;
      slug: string;
      title: string;
      status: string;
    }> = [];

    for (const art of payload.articles) {
      const f = art.prismaPostFields;

      const post = await tx.post.create({
        data: {
          title: f.title,
          slug: f.slug,
          excerpt: f.excerpt,
          content: f.content,
          featuredImage: f.featuredImage,
          status: "DRAFT",
          seoTitle: f.seoTitle,
          seoDescription: f.seoDescription,
          seoKeywords: f.seoKeywords,
          views: 0,
          readingTime: f.readingTime,
          publishedAt: null,
          submittedAt: null,
          reviewedAt: null,
          reviewerId: null,
          rejectionReason: null,
          author: {
            connect: { id: author!.id },
          },
          category: {
            connectOrCreate: {
              where: {
                slug: art.prismaRelations.category.connectOrCreate.where.slug,
              },
              create: {
                name: art.prismaRelations.category.connectOrCreate.create.name,
                slug: art.prismaRelations.category.connectOrCreate.create.slug,
              },
            },
          },
          tags: {
            connectOrCreate: art.prismaRelations.tags.connectOrCreate.map((t) => ({
              where: { slug: t.where.slug },
              create: { name: t.create.name, slug: t.create.slug },
            })),
          },
        },
      });

      // Create initial baseline PostRevision
      await tx.postRevision.create({
        data: {
          postId: post.id,
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          content: post.content,
          featuredImage: post.featuredImage,
          status: "DRAFT",
          seoTitle: post.seoTitle,
          seoDescription: post.seoDescription,
          seoKeywords: post.seoKeywords,
          readingTime: post.readingTime,
          categoryId: post.categoryId,
          authorId: author!.id,
        },
      });

      results.push({
        id: post.id,
        slug: post.slug,
        title: post.title,
        status: post.status,
      });
    }

    return results;
  });

  return {
    success: true,
    mode: "TRANSACTIONAL_WRITE",
    totalArticles: importedPosts.length,
    author,
    slugsChecked: slugs,
    slugCollisions: [],
    validationIssues: [],
    importedPosts,
  };
}
