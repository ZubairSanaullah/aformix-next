import fs from "fs";
import path from "path";
import { calculateReadingTime } from "./reading-time";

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
  maxWait?: number;
  timeout?: number;
}

export interface ImportValidationIssue {
  slug?: string;
  field: string;
  message: string;
}

export interface SchemaVerificationResult {
  valid: boolean;
  status: "VERIFIED" | "FAILED";
  preflightStatement: string;
  missingElements: string[];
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
  schemaPreflight?: SchemaVerificationResult;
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
    findFirst?: (args?: any) => Promise<any>;
  };
  post: {
    findMany: (args: {
      where: { slug: { in: string[] } };
      select: { slug: true };
    }) => Promise<Array<{ slug: string }>>;
    findFirst?: (args?: any) => Promise<any>;
    create: (args: any) => Promise<any>;
  };
  postRevision: {
    create: (args: any) => Promise<any>;
  };
  $transaction: <T>(
    fn: (tx: any) => Promise<T>,
    options?: { maxWait?: number; timeout?: number }
  ) => Promise<T>;
  $queryRaw?: <T = any>(query: any, ...values: any[]) => Promise<T>;
}

/**
 * Safely masks a hostname string for logging without exposing credentials or account identifiers.
 */
export function maskHostname(hostname: string): string {
  if (hostname === "localhost" || hostname === "127.0.0.1") {
    return hostname;
  }
  const parts = hostname.split(".");
  if (parts.length > 2) {
    const first = parts[0];
    const maskedFirst =
      first.length > 3
        ? `${first.slice(0, 2)}***${first.slice(-1)}`
        : first.length >= 2
        ? `${first[0]}***`
        : "***";
    return [maskedFirst, ...parts.slice(1)].join(".");
  }
  if (parts.length === 2) {
    const name = parts[0];
    const maskedName =
      name.length > 3
        ? `${name.slice(0, 2)}***`
        : name.length >= 2
        ? `${name[0]}***`
        : "***";
    return `${maskedName}.${parts[1]}`;
  }
  return hostname.length > 4 ? `${hostname.slice(0, 2)}***` : "***";
}

/**
 * Parses the datasource connection URL safely.
 * Strips usernames, passwords, query parameters, and fragments.
 * Returns only the safely masked host and database name.
 */
export function parseMaskedDatabaseTarget(databaseUrl?: string): {
  success: boolean;
  maskedHost?: string;
  databaseName?: string;
  error?: string;
} {
  if (!databaseUrl || databaseUrl.trim() === "") {
    return {
      success: false,
      error: "DATABASE_URL environment variable is missing or empty.",
    };
  }

  try {
    const parsed = new URL(databaseUrl.trim());
    const host = parsed.hostname;

    if (!host) {
      return {
        success: false,
        error: "Database URL does not contain a valid hostname.",
      };
    }

    const maskedHostName = maskHostname(host);
    const maskedHost = parsed.port ? `${maskedHostName}:${parsed.port}` : maskedHostName;
    const databaseName = parsed.pathname.replace(/^\/+/, "") || "(default)";

    return {
      success: true,
      maskedHost,
      databaseName,
    };
  } catch {
    return {
      success: false,
      error: "Datasource URL cannot be parsed safely.",
    };
  }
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

    // Exact slug alignment verification
    if (!f.slug || typeof f.slug !== "string") {
      issues.push({
        slug,
        field: "prismaPostFields.slug",
        message: "prismaPostFields.slug is missing or invalid.",
      });
    } else if (f.slug !== slug) {
      issues.push({
        slug,
        field: "slugMismatch",
        message: `Slug mismatch: existingSlug '${slug}' does not match prismaPostFields.slug '${f.slug}'.`,
      });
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
 * Requires an explicit payload path; never falls back to an unverified default.
 */
export function loadAndValidatePayload(
  payloadPath?: string
): { payload: ImportPayloadData; issues: ImportValidationIssue[] } {
  if (!payloadPath || payloadPath.trim() === "") {
    throw new Error(
      "Missing required payload path. Please supply an explicit path via --payload=<path>."
    );
  }

  const resolvedPath = path.resolve(payloadPath.trim());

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
 * Verifies that the target database schema has applied the required review workflow migration
 * and contains all necessary lifecycle columns.
 * Read-only preflight: does not apply migrations or alter any table structure.
 */
export async function verifyTargetSchema(
  prisma: ImportPrismaClient
): Promise<SchemaVerificationResult> {
  const missingElements: string[] = [];
  const preflightStatement =
    "PREFLIGHT NOTICE: This database preflight check verifies target schema prerequisites without applying migrations or altering table definitions. It has not been run against a live database during offline testing.";

  if (typeof prisma.$queryRaw === "function") {
    // 1. Check _prisma_migrations table for blog review workflow migration record
    try {
      const migrationRows = (await (prisma.$queryRaw as any)`
        SELECT "migration_name", "finished_at"
        FROM "_prisma_migrations"
        WHERE "migration_name" = '20261022104000_add_blog_review_workflow'
      `) as any[];

      if (
        !Array.isArray(migrationRows) ||
        migrationRows.length === 0 ||
        !migrationRows[0]?.finished_at
      ) {
        missingElements.push(
          "Migration '20261022104000_add_blog_review_workflow' is missing or incomplete in _prisma_migrations."
        );
      }
    } catch (err: any) {
      missingElements.push(
        `_prisma_migrations table check failed: ${err.message}`
      );
    }

    // 2. Check columns in information_schema
    try {
      const columnRows = (await (prisma.$queryRaw as any)`
        SELECT "table_name", "column_name"
        FROM "information_schema"."columns"
        WHERE "table_name" IN ('User', 'Post')
          AND "column_name" IN ('isBlogWriter', 'rejectionReason', 'reviewedAt', 'reviewerId', 'submittedAt')
      `) as any[];

      const found = new Set(
        Array.isArray(columnRows)
          ? columnRows.map((r: any) => `${r.table_name}.${r.column_name}`)
          : []
      );

      const requiredColumns = [
        "User.isBlogWriter",
        "Post.rejectionReason",
        "Post.reviewedAt",
        "Post.reviewerId",
        "Post.submittedAt",
      ];

      for (const col of requiredColumns) {
        if (!found.has(col)) {
          missingElements.push(`Required database column '${col}' is missing.`);
        }
      }
    } catch (err: any) {
      missingElements.push(
        `information_schema column check failed: ${err.message}`
      );
    }
  } else {
    // Model-based schema probes when $queryRaw is not available
    if (typeof prisma.user?.findFirst === "function") {
      try {
        await prisma.user.findFirst({
          select: { id: true, isBlogWriter: true },
        });
      } catch (err: any) {
        if (
          err?.message?.includes("isBlogWriter") ||
          err?.code === "P2021" ||
          err?.code === "P2022"
        ) {
          missingElements.push(
            "Required database column 'User.isBlogWriter' is missing."
          );
        } else {
          missingElements.push(`User schema probe failed: ${err.message}`);
        }
      }
    }

    if (typeof prisma.post?.findFirst === "function") {
      try {
        await prisma.post.findFirst({
          select: {
            id: true,
            rejectionReason: true,
            reviewedAt: true,
            reviewerId: true,
            submittedAt: true,
          },
        });
      } catch (err: any) {
        if (
          err?.message?.includes("rejectionReason") ||
          err?.message?.includes("reviewedAt") ||
          err?.message?.includes("reviewerId") ||
          err?.message?.includes("submittedAt") ||
          err?.code === "P2021" ||
          err?.code === "P2022"
        ) {
          missingElements.push(
            "Required Post lifecycle review columns are missing."
          );
        } else {
          missingElements.push(`Post schema probe failed: ${err.message}`);
        }
      }
    }
  }

  return {
    valid: missingElements.length === 0,
    status: missingElements.length === 0 ? "VERIFIED" : "FAILED",
    preflightStatement,
    missingElements,
  };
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
  let payload: ImportPayloadData;
  let issues: ImportValidationIssue[];

  try {
    const loaded = loadAndValidatePayload(options.payloadPath);
    payload = loaded.payload;
    issues = loaded.issues;
  } catch (err: any) {
    return {
      success: false,
      mode,
      totalArticles: 0,
      author: null,
      slugsChecked: [],
      slugCollisions: [],
      validationIssues: [
        {
          field: "payloadPath",
          message: err.message,
        },
      ],
      abortedReason: err.message,
    };
  }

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

  // Derive target slugs from the exact slug field written to the database
  const slugs = payload.articles.map((a) => a.prismaPostFields.slug || a.existingSlug);

  // 2. Schema preflight verification (executed prior to author and slug queries)
  const schemaCheck = await verifyTargetSchema(prisma);
  if (!schemaCheck.valid) {
    return {
      success: false,
      mode,
      totalArticles: payload.articles.length,
      author: null,
      slugsChecked: slugs,
      slugCollisions: [],
      validationIssues: issues,
      schemaPreflight: schemaCheck,
      abortedReason: `Database schema verification failed: ${schemaCheck.missingElements.join(
        "; "
      )}`,
    };
  }

  // 3. Author eligibility check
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
      schemaPreflight: schemaCheck,
      abortedReason: err.message,
    };
  }

  // 4. Slug collisions check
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
      schemaPreflight: schemaCheck,
      abortedReason: `Slug collision detected for ${collisions.length} slug(s): [${collisions.join(
        ", "
      )}]. Aborting entire batch without overwriting.`,
    };
  }

  // 5. If in DRY_RUN mode, stop here and return success
  if (!isExplicitWrite) {
    return {
      success: true,
      mode: "DRY_RUN",
      totalArticles: payload.articles.length,
      author,
      slugsChecked: slugs,
      slugCollisions: [],
      validationIssues: [],
      schemaPreflight: schemaCheck,
    };
  }

  // 6. Transactional write mode (only executed with explicit flag)
  // Options: maxWait: 20000ms (timeout to acquire database connection from pool),
  // timeout: 120000ms (transaction duration to safely accommodate all sequential operations across 9 articles over remote pooler).
  let importedPosts: Array<{
    id: string;
    slug: string;
    title: string;
    status: string;
  }>;

  try {
    importedPosts = await prisma.$transaction(
      async (tx: any) => {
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
      },
      {
        maxWait: options.maxWait ?? 10000,
        timeout: options.timeout ?? 30000,
      }
    );
  } catch (err: any) {
    return {
      success: false,
      mode,
      totalArticles: payload.articles.length,
      author,
      slugsChecked: slugs,
      slugCollisions: [],
      validationIssues: issues,
      schemaPreflight: schemaCheck,
      abortedReason: `Transactional write failed and was rolled back: ${err.message}`,
    };
  }

  return {
    success: true,
    mode: "TRANSACTIONAL_WRITE",
    totalArticles: importedPosts.length,
    author,
    slugsChecked: slugs,
    slugCollisions: [],
    validationIssues: [],
    schemaPreflight: schemaCheck,
    importedPosts,
  };
}
