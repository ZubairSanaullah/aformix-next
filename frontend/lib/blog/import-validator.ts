import { BLOG_ARTICLES, type BlogArticle } from "@/constants/blogData";
import { generateSlug } from "@/lib/blog/slug";
import { calculateReadingTime } from "@/lib/blog/reading-time";
import { calculateWordCount } from "@/lib/blog/word-count";

export type TechnicalValidationStatus = "PASS" | "FAIL";
export type ContentReviewStatus = "REQUIRED" | "NOT_REQUIRED";
export type AuthorResolutionStatus = "REQUIRED" | "RESOLVED";
export type TargetDatabaseCheckStatus = "NOT_PERFORMED";
export type ImportDisposition =
  | "HOLD_CONTENT_REVIEW"
  | "HOLD_AUTHOR_CONFIRMATION"
  | "HOLD_MAPPING"
  | "ELIGIBLE_FOR_HUMAN_REVIEW";

export interface ValidatorOptions {
  allowedImageHosts?: string[];
  minContentLength?: number;
  minWordCount?: number;
  knownAuthorMapping?: Record<string, string>; // Maps stated author name to a confirmed User.id
}

export interface ProposedPrismaMapping {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage: string | null;
  readingTime: number;
  views: number;
  publishedAt: string | null;
  status: "DRAFT"; // STRICT: Never PUBLISHED
  authorId: string;
  categoryId: string;
  tagNames: string[];
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
}

export interface ArticleValidationResult {
  id: string;
  slug: string;
  title: string;
  technicalValidation: TechnicalValidationStatus;
  contentReview: ContentReviewStatus;
  authorResolution: AuthorResolutionStatus;
  targetDatabaseCheck: TargetDatabaseCheckStatus;
  importDisposition: ImportDisposition;
  blockers: string[];
  warnings: string[];
  fieldAnalysis: {
    title: {
      length: number;
      valid: boolean;
      issues?: string[];
    };
    slug: {
      value: string;
      validSyntax: boolean;
      isDuplicate: boolean;
      issues?: string[];
    };
    excerpt: {
      length: number;
      valid: boolean;
      issues?: string[];
    };
    content: {
      length: number;
      wordCount: number;
      isTeaserEndingInEllipsis: boolean;
      isUnusuallyShort: boolean;
      editorialCompleteness: "INCOMPLETE_TEASER" | "FULL_BODY";
    };
    author: {
      statedName: string;
      isUnresolvedAttribution: boolean;
      databaseResolution: "UNRESOLVED_REQUIRES_USER_ID" | "RESOLVED";
      resolvedUserId: string | null;
    };
    category: {
      name: string;
      slug: string;
      mappingTarget: "Category.id";
    };
    tags: Array<{
      name: string;
      slug: string;
      mappingTarget: "Tag.id";
    }>;
    readingTime: {
      raw: string;
      parsedMinutes: number;
      calculatedMinutes: number;
      valid: boolean;
    };
    publishDate: {
      raw: string;
      parsedIso: string | null;
      valid: boolean;
    };
    image: {
      url: string;
      validUrl: boolean;
      hostAllowed: boolean;
    };
    unmappedFields: {
      mockId: string;
      featured: boolean;
      reactions: {
        likes: number;
        comments: number;
        shares: number;
      };
    };
    proposedPrismaMapping: ProposedPrismaMapping;
  };
}

export interface ImportManifestReport {
  timestamp: string;
  sourceDataset: {
    recordCount: number;
    sourceFile: string;
  };
  summary: {
    totalRecords: number;
    technicalPasses: number;
    technicalFailures: number;
    contentReviewBlockers: number;
    authorResolutionBlockers: number;
    dispositionCounts: {
      HOLD_CONTENT_REVIEW: number;
      HOLD_AUTHOR_CONFIRMATION: number;
      HOLD_MAPPING: number;
      ELIGIBLE_FOR_HUMAN_REVIEW: number;
    };
  };
  inventories: {
    categories: Array<{ name: string; slug: string; articleCount: number }>;
    tags: Array<{ name: string; slug: string; articleCount: number }>;
    unmappedFieldsIdentified: string[];
  };
  targetDatabaseChecks: {
    status: TargetDatabaseCheckStatus;
    reason: string;
    requiredFutureChecks: string[];
  };
  articles: ArticleValidationResult[];
  safetyStatement: string;
}

const KEBAB_SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DEFAULT_ALLOWED_IMAGE_HOSTS = [
  "images.unsplash.com",
  "cdn.simpleicons.org",
  "mtigyvdozzacbyzldcoe.supabase.co",
];

/**
 * Pure local import validator for static blog articles.
 * Strictly database-free: performs zero Prisma instantiations, queries, or network requests.
 */
export function validateStaticBlogArticles(
  articles: BlogArticle[] = BLOG_ARTICLES,
  options: ValidatorOptions = {}
): ImportManifestReport {
  const allowedHosts = options.allowedImageHosts ?? DEFAULT_ALLOWED_IMAGE_HOSTS;
  const minContentLength = options.minContentLength ?? 150;
  const minWordCount = options.minWordCount ?? 30;
  const knownAuthorMapping = options.knownAuthorMapping ?? {};

  // Track slug frequencies for intra-dataset collision detection
  const slugCounts = new Map<string, number>();
  for (const a of articles) {
    if (a && typeof a.slug === "string") {
      slugCounts.set(a.slug, (slugCounts.get(a.slug) || 0) + 1);
    }
  }

  // Track categories and tags
  const categoryMap = new Map<string, { slug: string; count: number }>();
  const tagMap = new Map<string, { slug: string; count: number }>();

  let technicalPasses = 0;
  let technicalFailures = 0;
  let contentReviewBlockers = 0;
  let authorResolutionBlockers = 0;

  const dispositionCounts = {
    HOLD_CONTENT_REVIEW: 0,
    HOLD_AUTHOR_CONFIRMATION: 0,
    HOLD_MAPPING: 0,
    ELIGIBLE_FOR_HUMAN_REVIEW: 0,
  };

  const results: ArticleValidationResult[] = articles.map((article) => {
    const blockers: string[] = [];
    const warnings: string[] = [];
    let technicalValid = true;

    // 1. Title validation (matches postSchema: 5 - 150 chars)
    const title = typeof article.title === "string" ? article.title.trim() : "";
    const titleIssues: string[] = [];
    if (!title) {
      titleIssues.push("Title is missing or empty");
      technicalValid = false;
    } else if (title.length < 5) {
      titleIssues.push(`Title too short (${title.length} chars; min 5)`);
      technicalValid = false;
    } else if (title.length > 150) {
      titleIssues.push(`Title too long (${title.length} chars; max 150)`);
      technicalValid = false;
    }

    // 2. Slug validation
    const rawSlug = typeof article.slug === "string" ? article.slug.trim() : "";
    const slugIssues: string[] = [];
    const isDuplicate = (slugCounts.get(rawSlug) || 0) > 1;
    const validSyntax = KEBAB_SLUG_REGEX.test(rawSlug);

    if (!rawSlug) {
      slugIssues.push("Slug is missing");
      technicalValid = false;
    } else {
      if (!validSyntax) {
        slugIssues.push("Slug contains invalid characters; must be lowercase kebab-case");
        technicalValid = false;
      }
      if (isDuplicate) {
        slugIssues.push(`Duplicate slug '${rawSlug}' found multiple times in source dataset`);
        technicalValid = false;
      }
    }

    // 3. Excerpt (description) validation (postSchema: 20 - 300 chars)
    const excerpt = typeof article.description === "string" ? article.description.trim() : "";
    const excerptIssues: string[] = [];
    if (!excerpt) {
      excerptIssues.push("Description/excerpt is missing");
      technicalValid = false;
    } else if (excerpt.length < 20) {
      excerptIssues.push(`Excerpt too short (${excerpt.length} chars; min 20)`);
      technicalValid = false;
    } else if (excerpt.length > 300) {
      excerptIssues.push(`Excerpt too long (${excerpt.length} chars; max 300)`);
      technicalValid = false;
    }

    // 4. Content / Body validation & Teaser detection
    const content = typeof article.content === "string" ? article.content.trim() : "";
    const wordCount = calculateWordCount(content);
    const isTeaserEndingInEllipsis =
      content.endsWith("...") || content.endsWith("…") || /\.{3,}$/.test(content);
    const isUnusuallyShort = content.length < minContentLength || wordCount < minWordCount;

    // Technical check: schema requires at least 50 chars
    if (!content || content.length < 50) {
      technicalValid = false;
      blockers.push(`Technical content validation failed (${content.length} chars; min 50 required)`);
    }

    // Editorial check: Teaser vs Full Body
    const editorialCompleteness: "INCOMPLETE_TEASER" | "FULL_BODY" =
      isTeaserEndingInEllipsis || isUnusuallyShort ? "INCOMPLETE_TEASER" : "FULL_BODY";

    let contentReview: ContentReviewStatus = "NOT_REQUIRED";
    if (editorialCompleteness === "INCOMPLETE_TEASER") {
      contentReview = "REQUIRED";
      contentReviewBlockers++;
      blockers.push(
        isTeaserEndingInEllipsis
          ? "Content is a teaser stub ending in an ellipsis ('...'); requires full editorial body before publication"
          : `Content is unusually brief (${content.length} chars, ${wordCount} words); editorial expansion required`
      );
    }

    // 5. Author Resolution
    const statedAuthorName = article.author?.name ? article.author.name.trim() : "";
    const resolvedUserId = knownAuthorMapping[statedAuthorName] || null;
    let authorResolution: AuthorResolutionStatus = "REQUIRED";

    if (!statedAuthorName) {
      technicalValid = false;
      authorResolutionBlockers++;
      blockers.push("Author information is missing entirely");
    } else if (resolvedUserId) {
      authorResolution = "RESOLVED";
    } else {
      authorResolution = "REQUIRED";
      authorResolutionBlockers++;
      blockers.push(
        `Author attribution '${statedAuthorName}' is unresolved: requires explicit User.id mapping in target database`
      );
    }

    // 6. Category mapping
    const categoryName = typeof article.category === "string" ? article.category.trim() : "";
    if (!categoryName) {
      technicalValid = false;
      blockers.push("Category is missing");
    } else {
      const catSlug = generateSlug(categoryName);
      const existing = categoryMap.get(categoryName);
      if (existing) {
        existing.count++;
      } else {
        categoryMap.set(categoryName, { slug: catSlug, count: 1 });
      }
    }

    // 7. Tags mapping
    const tagItems = Array.isArray(article.tags) ? article.tags : [];
    const analyzedTags = tagItems.map((tagName) => {
      const cleanTag = String(tagName).trim();
      const tagSlug = generateSlug(cleanTag);
      const existing = tagMap.get(cleanTag);
      if (existing) {
        existing.count++;
      } else {
        tagMap.set(cleanTag, { slug: tagSlug, count: 1 });
      }
      return {
        name: cleanTag,
        slug: tagSlug,
        mappingTarget: "Tag.id" as const,
      };
    });

    // 8. Reading time representation
    const rawReadingTime = typeof article.readingTime === "string" ? article.readingTime : "";
    const parsedMinutes = parseInt(rawReadingTime.replace(/\D/g, ""), 10) || 0;
    const calculatedMinutes = calculateReadingTime(content);
    const validReadingTime = parsedMinutes > 0;
    if (!validReadingTime) {
      warnings.push(`Reading time representation '${rawReadingTime}' could not be parsed to positive integer`);
    }

    // 9. Publication Date parsing
    const rawPublishDate = typeof article.publishDate === "string" ? article.publishDate : "";
    const parsedDateMs = Date.parse(rawPublishDate);
    const validDate = !Number.isNaN(parsedDateMs);
    const parsedIso = validDate ? new Date(parsedDateMs).toISOString() : null;
    if (!validDate) {
      technicalValid = false;
      blockers.push(`Publish date '${rawPublishDate}' is not a valid parseable date string`);
    }

    // 10. Featured Image URL check
    const imageUrl = typeof article.image === "string" ? article.image.trim() : "";
    let validUrl = false;
    let hostAllowed = false;
    try {
      if (imageUrl.startsWith("http://") || imageUrl.startsWith("https://")) {
        const parsed = new URL(imageUrl);
        validUrl = true;
        hostAllowed = allowedHosts.some((host) => parsed.hostname === host || parsed.hostname.endsWith(`.${host}`));
      }
    } catch {
      validUrl = false;
    }

    if (!validUrl) {
      warnings.push(`Featured image URL '${imageUrl}' is not a valid absolute URL`);
    } else if (!hostAllowed) {
      warnings.push(`Featured image host is not in allowed remote patterns: ${imageUrl}`);
    }

    // 11. Unmapped Fields identification
    const unmappedFields = {
      mockId: article.id,
      featured: Boolean(article.featured),
      reactions: article.reactions || { likes: 0, comments: 0, shares: 0 },
    };
    warnings.push(
      `Mock ID '${article.id}', 'featured: ${article.featured}', and reactions ({ likes: ${article.reactions?.likes || 0} }) have no direct Prisma Post column and will be omitted from database writes.`
    );

    // 12. Evaluate overall technical status and disposition
    const technicalValidation: TechnicalValidationStatus = technicalValid && blockers.length === 0 ? "PASS" : technicalValid ? "PASS" : "FAIL";

    if (technicalValidation === "PASS") {
      technicalPasses++;
    } else {
      technicalFailures++;
    }

    let importDisposition: ImportDisposition;
    if (technicalValidation === "FAIL") {
      importDisposition = "HOLD_MAPPING";
    } else if (contentReview === "REQUIRED" && authorResolution === "REQUIRED") {
      // Both blockers coexist; priority hold on content review while retaining author blocker in blockers list
      importDisposition = "HOLD_CONTENT_REVIEW";
    } else if (contentReview === "REQUIRED") {
      importDisposition = "HOLD_CONTENT_REVIEW";
    } else if (authorResolution === "REQUIRED") {
      importDisposition = "HOLD_AUTHOR_CONFIRMATION";
    } else if (slugIssues.length > 0 || !categoryName) {
      importDisposition = "HOLD_MAPPING";
    } else {
      importDisposition = "ELIGIBLE_FOR_HUMAN_REVIEW";
    }

    dispositionCounts[importDisposition]++;

    // 13. Proposed Prisma mapping
    const proposedPrismaMapping: ProposedPrismaMapping = {
      title,
      slug: rawSlug,
      excerpt,
      content,
      featuredImage: imageUrl || null,
      readingTime: parsedMinutes || calculatedMinutes || 1,
      views: typeof article.views === "number" ? article.views : 0,
      publishedAt: parsedIso,
      status: "DRAFT", // Enforce DRAFT; never PUBLISHED
      authorId: resolvedUserId || "<UNRESOLVED_REQUIRES_USER_ID>",
      categoryId: `<PENDING_CATEGORY_LOOKUP:${generateSlug(categoryName)}>`,
      tagNames: analyzedTags.map((t) => t.name),
      seoTitle: title,
      seoDescription: excerpt,
      seoKeywords: analyzedTags.map((t) => t.name).join(", "),
    };

    return {
      id: article.id,
      slug: rawSlug,
      title,
      technicalValidation,
      contentReview,
      authorResolution,
      targetDatabaseCheck: "NOT_PERFORMED",
      importDisposition,
      blockers,
      warnings,
      fieldAnalysis: {
        title: {
          length: title.length,
          valid: titleIssues.length === 0,
          issues: titleIssues.length > 0 ? titleIssues : undefined,
        },
        slug: {
          value: rawSlug,
          validSyntax,
          isDuplicate,
          issues: slugIssues.length > 0 ? slugIssues : undefined,
        },
        excerpt: {
          length: excerpt.length,
          valid: excerptIssues.length === 0,
          issues: excerptIssues.length > 0 ? excerptIssues : undefined,
        },
        content: {
          length: content.length,
          wordCount,
          isTeaserEndingInEllipsis,
          isUnusuallyShort,
          editorialCompleteness,
        },
        author: {
          statedName: statedAuthorName,
          isUnresolvedAttribution: !resolvedUserId,
          databaseResolution: resolvedUserId ? "RESOLVED" : "UNRESOLVED_REQUIRES_USER_ID",
          resolvedUserId,
        },
        category: {
          name: categoryName,
          slug: generateSlug(categoryName),
          mappingTarget: "Category.id",
        },
        tags: analyzedTags,
        readingTime: {
          raw: rawReadingTime,
          parsedMinutes,
          calculatedMinutes,
          valid: validReadingTime,
        },
        publishDate: {
          raw: rawPublishDate,
          parsedIso,
          valid: validDate,
        },
        image: {
          url: imageUrl,
          validUrl,
          hostAllowed,
        },
        unmappedFields,
        proposedPrismaMapping,
      },
    };
  });

  const categories = Array.from(categoryMap.entries()).map(([name, data]) => ({
    name,
    slug: data.slug,
    articleCount: data.count,
  }));

  const tags = Array.from(tagMap.entries()).map(([name, data]) => ({
    name,
    slug: data.slug,
    articleCount: data.count,
  }));

  return {
    timestamp: "2026-10-22T15:00:00.000Z",
    sourceDataset: {
      recordCount: articles.length,
      sourceFile: "frontend/constants/blogData.ts",
    },
    summary: {
      totalRecords: articles.length,
      technicalPasses,
      technicalFailures,
      contentReviewBlockers,
      authorResolutionBlockers,
      dispositionCounts,
    },
    inventories: {
      categories,
      tags,
      unmappedFieldsIdentified: [
        "id (mock numerical ID -> Prisma auto CUID)",
        "featured (boolean flag -> no Prisma Post column)",
        "reactions.likes (numerical -> no Prisma reaction model)",
        "reactions.comments (numerical -> no Prisma reaction model)",
        "reactions.shares (numerical -> no Prisma reaction model)",
      ],
    },
    targetDatabaseChecks: {
      status: "NOT_PERFORMED",
      reason:
        "Offline safety boundary strictly prevents database instantiation, network calls, or queries. All database checks must be executed in a distinct dry-run phase with an active read connection.",
      requiredFutureChecks: [
        "Query Post table for slug collisions (where: { slug: in [...] })",
        "Query User table for active author accounts with role ADMIN or isBlogWriter: true",
        "Query Category table to connect existing category IDs or plan creates",
        "Query Tag table to connect existing tag IDs or plan creates",
        "Check migration status: verify whether review workflow columns exist in the target database",
      ],
    },
    articles: results,
    safetyStatement:
      "DETERMINISTIC OFFLINE AUDIT: Zero database connections were opened, zero queries were executed, and zero records were imported, published, or mutated.",
  };
}

/**
 * Formats the validation report into a human-readable summary string.
 */
export function formatValidationReport(report: ImportManifestReport): string {
  const lines: string[] = [];

  lines.push("================================================================================");
  lines.push("            AFORMIX BLOG — OFFLINE STATIC IMPORT VALIDATION REPORT               ");
  lines.push("================================================================================");
  lines.push(`Source File     : ${report.sourceDataset.sourceFile}`);
  lines.push(`Total Records   : ${report.summary.totalRecords}`);
  lines.push(`Technical Passes: ${report.summary.technicalPasses}`);
  lines.push(`Technical Fails : ${report.summary.technicalFailures}`);
  lines.push(`Content Blockers: ${report.summary.contentReviewBlockers} (Articles with stubs/ellipses)`);
  lines.push(`Author Blockers : ${report.summary.authorResolutionBlockers} (Articles needing User.id)`);
  lines.push("--------------------------------------------------------------------------------");
  lines.push("IMPORT DISPOSITION BREAKDOWN:");
  lines.push(`  - HOLD_CONTENT_REVIEW       : ${report.summary.dispositionCounts.HOLD_CONTENT_REVIEW}`);
  lines.push(`  - HOLD_AUTHOR_CONFIRMATION  : ${report.summary.dispositionCounts.HOLD_AUTHOR_CONFIRMATION}`);
  lines.push(`  - HOLD_MAPPING              : ${report.summary.dispositionCounts.HOLD_MAPPING}`);
  lines.push(`  - ELIGIBLE_FOR_HUMAN_REVIEW : ${report.summary.dispositionCounts.ELIGIBLE_FOR_HUMAN_REVIEW}`);
  lines.push("--------------------------------------------------------------------------------");
  lines.push(`CATEGORY INVENTORY (${report.inventories.categories.length} unique):`);
  report.inventories.categories.forEach((cat) => {
    lines.push(`  • ${cat.name} (slug: '${cat.slug}', count: ${cat.articleCount})`);
  });
  lines.push("--------------------------------------------------------------------------------");
  lines.push(`TAG INVENTORY (${report.inventories.tags.length} unique):`);
  report.inventories.tags.forEach((tag) => {
    lines.push(`  • ${tag.name} (slug: '${tag.slug}', count: ${tag.articleCount})`);
  });
  lines.push("--------------------------------------------------------------------------------");
  lines.push("UNMAPPED FIELDS IDENTIFIED (Will be omitted from Prisma Post writes):");
  report.inventories.unmappedFieldsIdentified.forEach((field) => {
    lines.push(`  [!] ${field}`);
  });
  lines.push("--------------------------------------------------------------------------------");
  lines.push(`TARGET DATABASE CHECKS: ${report.targetDatabaseChecks.status}`);
  lines.push(`Reason: ${report.targetDatabaseChecks.reason}`);
  lines.push("Future Checks Required Prior To Live Import:");
  report.targetDatabaseChecks.requiredFutureChecks.forEach((check) => {
    lines.push(`  [ ] ${check}`);
  });
  lines.push("================================================================================");
  lines.push("PER-ARTICLE AUDIT & DISPOSITION:");
  lines.push("================================================================================");

  report.articles.forEach((art, index) => {
    lines.push(`[${index + 1}/9] Slug: /blog/${art.slug}`);
    lines.push(`      Title               : ${art.title}`);
    lines.push(`      Technical Validation: ${art.technicalValidation}`);
    lines.push(`      Content Review      : ${art.contentReview}`);
    lines.push(`      Author Resolution   : ${art.authorResolution}`);
    lines.push(`      Database Check      : ${art.targetDatabaseCheck}`);
    lines.push(`      Disposition         : ${art.importDisposition}`);
    lines.push(`      Body Editorial State: ${art.fieldAnalysis.content.editorialCompleteness} (${art.fieldAnalysis.content.length} chars, ${art.fieldAnalysis.content.wordCount} words)`);
    lines.push(`      Target Proposed Post: status="DRAFT" (NEVER AUTO-PUBLISHED)`);
    if (art.blockers.length > 0) {
      lines.push("      Blockers:");
      art.blockers.forEach((b) => lines.push(`        ❌ ${b}`));
    }
    if (art.warnings.length > 0) {
      lines.push("      Warnings:");
      art.warnings.forEach((w) => lines.push(`        ⚠️  ${w}`));
    }
    lines.push("");
  });

  lines.push("================================================================================");
  lines.push(`SAFETY STATEMENT: ${report.safetyStatement}`);
  lines.push("================================================================================");

  return lines.join("\n");
}
