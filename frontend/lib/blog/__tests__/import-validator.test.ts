import { describe, it, expect } from "vitest";
import {
  validateStaticBlogArticles,
  formatValidationReport,
  type ArticleValidationResult,
} from "../import-validator";
import { BLOG_ARTICLES, type BlogArticle } from "@/constants/blogData";

describe("Offline Static Blog Import Validator", () => {
  // Test 1: All nine records are discovered
  it("1. discovers and inspects all nine static records by default", () => {
    const report = validateStaticBlogArticles();
    expect(report.sourceDataset.recordCount).toBe(9);
    expect(report.summary.totalRecords).toBe(9);
    expect(report.articles).toHaveLength(9);

    const slugs = report.articles.map((a) => a.slug);
    expect(slugs).toContain("saas-architecture-best-practices");
    expect(slugs).toContain("react-performance-optimization");
    expect(slugs).toContain("seo-strategy-saas");
    expect(slugs).toContain("react-native-mobile-development");
    expect(slugs).toContain("typescript-best-practices");
    expect(slugs).toContain("digital-transformation-business-case");
    expect(slugs).toContain("api-design-principles");
    expect(slugs).toContain("kubernetes-cloud-native");
    expect(slugs).toContain("saas-security-checklist");
  });

  // Test 2: Duplicate source slugs are detected
  it("2. detects duplicate source slugs within the source dataset", () => {
    const fixtureWithDuplicate: BlogArticle[] = [
      {
        ...BLOG_ARTICLES[0],
        id: "mock-1",
        slug: "duplicate-slug-test",
      },
      {
        ...BLOG_ARTICLES[1],
        id: "mock-2",
        slug: "duplicate-slug-test",
      },
    ];

    const report = validateStaticBlogArticles(fixtureWithDuplicate);
    expect(report.summary.totalRecords).toBe(2);
    expect(report.articles[0].fieldAnalysis.slug.isDuplicate).toBe(true);
    expect(report.articles[1].fieldAnalysis.slug.isDuplicate).toBe(true);
    expect(report.articles[0].technicalValidation).toBe("FAIL");
    expect(report.articles[0].fieldAnalysis.slug.issues).toEqual(
      expect.arrayContaining([expect.stringContaining("Duplicate slug 'duplicate-slug-test'")])
    );
  });

  // Test 3: Missing required fields and invalid values are reported
  it("3. reports missing required fields, invalid lengths, and malformed slugs", () => {
    const invalidFixture: BlogArticle[] = [
      {
        id: "bad-1",
        title: "Hi", // Too short (min 5)
        description: "Short", // Too short (min 20)
        content: "Short", // Too short (min 50)
        category: "", // Missing
        image: "not-a-valid-url",
        author: { name: "" }, // Missing author name
        publishDate: "not-a-date", // Invalid date
        readingTime: "invalid",
        views: -10,
        featured: false,
        slug: "INVALID SLUG WITH SPACES & CAPS",
        tags: [],
        reactions: { likes: 0, comments: 0, shares: 0 },
      },
    ];

    const report = validateStaticBlogArticles(invalidFixture);
    const item = report.articles[0];

    expect(item.technicalValidation).toBe("FAIL");
    expect(item.fieldAnalysis.title.valid).toBe(false);
    expect(item.fieldAnalysis.excerpt.valid).toBe(false);
    expect(item.fieldAnalysis.slug.validSyntax).toBe(false);
    expect(item.fieldAnalysis.publishDate.valid).toBe(false);
    expect(item.fieldAnalysis.image.validUrl).toBe(false);
    expect(item.blockers).toEqual(
      expect.arrayContaining([
        expect.stringContaining("Technical content validation failed"),
        expect.stringContaining("Author information is missing entirely"),
        expect.stringContaining("Publish date 'not-a-date' is not a valid parseable date string"),
      ])
    );
  });

  // Test 4: Teaser-like content is flagged independently of minimum-length validation
  it("4. flags teaser-like content ending in ellipsis independently of technical length validation", () => {
    // 60 chars satisfies technical length (> 50), but ends with '...'
    const teaserSatisfyingLength: BlogArticle = {
      ...BLOG_ARTICLES[0],
      content: "This sentence contains more than fifty characters easily...",
    };

    const report = validateStaticBlogArticles([teaserSatisfyingLength]);
    const item = report.articles[0];

    // Technical validation passes because length >= 50
    expect(item.fieldAnalysis.content.length).toBeGreaterThanOrEqual(50);
    // Editorial completeness is flagged as INCOMPLETE_TEASER
    expect(item.fieldAnalysis.content.isTeaserEndingInEllipsis).toBe(true);
    expect(item.fieldAnalysis.content.editorialCompleteness).toBe("INCOMPLETE_TEASER");
    expect(item.contentReview).toBe("REQUIRED");
    expect(item.blockers).toEqual(
      expect.arrayContaining([
        expect.stringContaining("Content is a teaser stub ending in an ellipsis"),
      ])
    );
  });

  // Test 5: An unresolved author is always reported
  it("5. always reports stated author 'Aformix' as requiring target database User.id resolution", () => {
    const report = validateStaticBlogArticles();

    report.articles.forEach((art) => {
      expect(art.authorResolution).toBe("REQUIRED");
      expect(art.fieldAnalysis.author.statedName).toBe("Aformix");
      expect(art.fieldAnalysis.author.isUnresolvedAttribution).toBe(true);
      expect(art.fieldAnalysis.author.databaseResolution).toBe("UNRESOLVED_REQUIRES_USER_ID");
      expect(art.fieldAnalysis.author.resolvedUserId).toBeNull();
      expect(art.blockers).toEqual(
        expect.arrayContaining([
          expect.stringContaining("Author attribution 'Aformix' is unresolved"),
        ])
      );
    });
  });

  // Test 6: Category and tag inventories are deterministic
  it("6. builds deterministic category and tag inventories matching source data", () => {
    const report = validateStaticBlogArticles();

    // Exactly 5 unique categories
    expect(report.inventories.categories).toHaveLength(5);
    const categoryNames = report.inventories.categories.map((c) => c.name).sort();
    expect(categoryNames).toEqual([
      "Business Growth",
      "Mobile Apps",
      "SEO",
      "SaaS",
      "Web Development",
    ]);

    // Exactly 29 unique tags
    expect(report.inventories.tags).toHaveLength(29);
    const tagSlugs = report.inventories.tags.map((t) => t.slug);
    expect(tagSlugs).toContain("saas");
    expect(tagSlugs).toContain("architecture");
    expect(tagSlugs).toContain("react");
    expect(tagSlugs).toContain("typescript");
    expect(tagSlugs).toContain("kubernetes");
  });

  // Test 7: Unsupported source fields are reported rather than silently discarded
  it("7. explicitly reports unmapped source fields (id, featured, reactions) as warnings", () => {
    const report = validateStaticBlogArticles();

    expect(report.inventories.unmappedFieldsIdentified).toEqual(
      expect.arrayContaining([
        expect.stringContaining("mock numerical ID"),
        expect.stringContaining("featured (boolean flag"),
        expect.stringContaining("reactions.likes"),
      ])
    );

    report.articles.forEach((art) => {
      expect(art.warnings).toEqual(
        expect.arrayContaining([
          expect.stringContaining("have no direct Prisma Post column and will be omitted"),
        ])
      );
      expect(art.fieldAnalysis.unmappedFields.mockId).toBeDefined();
      expect(art.fieldAnalysis.unmappedFields.reactions).toBeDefined();
    });
  });

  // Test 8: Content and author blockers can coexist for one article
  it("8. preserves both content and author blockers simultaneously on an article", () => {
    const report = validateStaticBlogArticles();
    const item = report.articles[0];

    expect(item.contentReview).toBe("REQUIRED");
    expect(item.authorResolution).toBe("REQUIRED");

    // Both blockers must be present in the blockers array without masking one another
    const hasContentBlocker = item.blockers.some((b) => b.includes("teaser stub"));
    const hasAuthorBlocker = item.blockers.some((b) => b.includes("Author attribution 'Aformix'"));

    expect(hasContentBlocker).toBe(true);
    expect(hasAuthorBlocker).toBe(true);
    expect(item.importDisposition).toBe("HOLD_CONTENT_REVIEW");
  });

  // Test 9: The validator never recommends automatic publication
  it("9. strictly targets status='DRAFT' and never authorizes automatic publication", () => {
    const report = validateStaticBlogArticles();

    report.articles.forEach((art) => {
      expect(art.fieldAnalysis.proposedPrismaMapping.status).toBe("DRAFT");
      expect(art.importDisposition).not.toBe("ELIGIBLE_FOR_HUMAN_REVIEW");
    });
  });

  // Test 10: Target-database checks remain NOT_PERFORMED
  it("10. keeps targetDatabaseCheck strictly as NOT_PERFORMED with documented future checks", () => {
    const report = validateStaticBlogArticles();

    expect(report.targetDatabaseChecks.status).toBe("NOT_PERFORMED");
    expect(report.targetDatabaseChecks.requiredFutureChecks.length).toBeGreaterThanOrEqual(4);

    report.articles.forEach((art) => {
      expect(art.targetDatabaseCheck).toBe("NOT_PERFORMED");
    });
  });

  // Test 11: A second run produces equivalent output (deterministic)
  it("11. produces strictly deterministic, identical results across successive runs", () => {
    const run1 = validateStaticBlogArticles();
    const run2 = validateStaticBlogArticles();

    expect(JSON.stringify(run1)).toBe(JSON.stringify(run2));

    const formatted1 = formatValidationReport(run1);
    const formatted2 = formatValidationReport(run2);
    expect(formatted1).toBe(formatted2);
  });

  // Test 12: Import validation does not require a database connection
  it("12. completes validation in pure offline mode without database access", () => {
    const start = performance.now();
    const report = validateStaticBlogArticles();
    const duration = performance.now() - start;

    expect(report.summary.totalRecords).toBe(9);
    expect(report.safetyStatement).toContain("Zero database connections were opened");
    // Execution is purely in-memory and executes in single-digit milliseconds
    expect(duration).toBeLessThan(100);
  });

  // Test 13: When author and content are resolved, article transitions to ELIGIBLE_FOR_HUMAN_REVIEW
  it("13. transitions to ELIGIBLE_FOR_HUMAN_REVIEW when full editorial content and author ID are provided", () => {
    const cleanFullArticle: BlogArticle = {
      ...BLOG_ARTICLES[0],
      content:
        "Modern SaaS applications require thoughtful architecture decisions. In this comprehensive guide, we cover microservices, event-driven architecture, database sharding, multi-tenancy isolation strategies, and resilient API gateways. All code examples follow industry best practices and have been verified in production environments.",
    };

    const report = validateStaticBlogArticles([cleanFullArticle], {
      knownAuthorMapping: {
        Aformix: "usr_confirmed_author_123",
      },
    });

    const item = report.articles[0];
    expect(item.technicalValidation).toBe("PASS");
    expect(item.contentReview).toBe("NOT_REQUIRED");
    expect(item.authorResolution).toBe("RESOLVED");
    expect(item.fieldAnalysis.author.resolvedUserId).toBe("usr_confirmed_author_123");
    expect(item.blockers).toHaveLength(0);
    expect(item.importDisposition).toBe("ELIGIBLE_FOR_HUMAN_REVIEW");
    expect(item.fieldAnalysis.proposedPrismaMapping.status).toBe("DRAFT");
  });
});
