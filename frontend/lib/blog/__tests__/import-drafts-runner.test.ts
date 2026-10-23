import { describe, it, expect, vi, beforeEach } from "vitest";
import fs from "fs";
import {
  loadAndValidatePayload,
  validatePayloadStructure,
  validateAuthorEligibility,
  checkSlugCollisions,
  runEditorialImport,
  verifyTargetSchema,
  parseMaskedDatabaseTarget,
  maskHostname,
  type ImportPrismaClient,
  type ImportPayloadData,
  type PayloadArticle,
} from "../import-drafts-runner";
import { calculateReadingTime } from "../reading-time";
import { parseCliArguments } from "../../../scripts/import-editorial-drafts";

function createValidArticle(
  slug: string,
  title: string,
  categorySlug: string,
  categoryName: string,
  tags: Array<{ slug: string; name: string }>
): PayloadArticle {
  const content =
    `# ${title}\n\n` +
    "This is a detailed and comprehensive guide to software architecture and engineering patterns. ".repeat(
      30
    );
  const readingTime = calculateReadingTime(content);
  return {
    sourceFile: `${slug}.md`,
    existingSlug: slug,
    existingTitleInBlogData: title,
    proposedTitle: title,
    titleChanged: false,
    prismaPostFields: {
      title,
      slug,
      excerpt: `A comprehensive production blueprint and engineering guide for ${title.toLowerCase()}.`,
      content,
      featuredImage: null,
      status: "DRAFT",
      seoTitle: `${title} | Aformix`,
      seoDescription: `Comprehensive engineering guide for ${title.toLowerCase()}.`,
      seoKeywords: tags.map((t) => t.name).join(", "),
      views: 0,
      readingTime,
      publishedAt: null,
      submittedAt: null,
      reviewedAt: null,
      reviewerId: null,
      rejectionReason: null,
    },
    prismaRelations: {
      category: {
        targetModel: "Category",
        connectOrCreate: {
          where: { slug: categorySlug },
          create: { name: categoryName, slug: categorySlug },
        },
      },
      tags: {
        targetModel: "Tag",
        connectOrCreate: tags.map((t) => ({
          where: { slug: t.slug },
          create: { name: t.name, slug: t.slug },
        })),
      },
      author: {
        targetModel: "User",
        status: "UNRESOLVED",
        foreignKeyField: "authorId",
        note: "Requires confirmed User.id prior to CMS import",
      },
    },
    contentMetrics: {
      characterCount: content.length,
      totalWordCount: content.split(/\s+/).length,
      proseWordCount: content.split(/\s+/).length,
      codeBlockCount: 0,
      appReadingTimeMinutes: readingTime,
      proseReadingTimeMinutes: readingTime,
      frontmatterTargetMinutes: readingTime,
    },
    duplicateHandling: {
      policy: "ABORT_ON_COLLISION",
      checkField: "Post.slug",
      actionIfFound: "Skip or abort transactional batch without overwriting existing records",
    },
  };
}

export function createValidPayloadFixture(): ImportPayloadData {
  return {
    version: "1.1.0",
    schemaTarget: "Prisma Post model (PostgreSQL)",
    totalArticles: 9,
    authorBlockerStatus: "UNRESOLVED_REQUIRES_HUMAN_MAPPING",
    duplicateSlugPolicy: "SAFE_ABORT_NEVER_OVERWRITE",
    articles: [
      createValidArticle(
        "api-design-principles",
        "API Design Principles for Modern Web Applications",
        "web-development",
        "Web Development",
        [{ slug: "api", name: "API" }]
      ),
      createValidArticle(
        "digital-transformation-business-case",
        "Building the Business Case for Digital Transformation",
        "business-growth",
        "Business Growth",
        [{ slug: "business", name: "Business" }]
      ),
      createValidArticle(
        "kubernetes-cloud-native",
        "Cloud-Native Architecture with Kubernetes",
        "web-development",
        "Web Development",
        [{ slug: "kubernetes", name: "Kubernetes" }]
      ),
      createValidArticle(
        "react-native-mobile-development",
        "Cross-Platform Mobile Development with React Native",
        "mobile-apps",
        "Mobile Apps",
        [{ slug: "mobile", name: "Mobile" }]
      ),
      createValidArticle(
        "react-performance-optimization",
        "Mastering React Performance Optimization",
        "web-development",
        "Web Development",
        [{ slug: "react", name: "React" }]
      ),
      createValidArticle(
        "saas-architecture-best-practices",
        "SaaS Architecture Best Practices",
        "saas",
        "SaaS",
        [{ slug: "architecture", name: "Architecture" }]
      ),
      createValidArticle(
        "saas-security-checklist",
        "SaaS Application Security Checklist",
        "saas",
        "SaaS",
        [{ slug: "security", name: "Security" }]
      ),
      createValidArticle(
        "seo-strategy-saas",
        "SEO Strategy for Enterprise SaaS",
        "seo",
        "SEO",
        [{ slug: "seo", name: "SEO" }]
      ),
      createValidArticle(
        "typescript-best-practices",
        "TypeScript Best Practices for Large-Scale Applications",
        "web-development",
        "Web Development",
        [{ slug: "typescript", name: "TypeScript" }]
      ),
    ],
  };
}

describe("Offline CMS Editorial Drafts Import Runner", () => {
  let mockPrisma: ImportPrismaClient;
  let mockTransactionFn: any;
  const mockPayloadPath = "/mock/cms_payload.json";

  beforeEach(() => {
    vi.clearAllMocks();

    // Default mock filesystem setup for mock payload path
    vi.spyOn(fs, "existsSync").mockImplementation((p) => {
      return String(p).includes("mock");
    });
    vi.spyOn(fs, "readFileSync").mockImplementation((p) => {
      if (String(p).includes("mock")) {
        return JSON.stringify(createValidPayloadFixture());
      }
      throw new Error(`File not found: ${p}`);
    });

    mockTransactionFn = vi.fn(async (cb: any, _options?: any) => {
      const tx = {
        post: {
          create: vi.fn(async (args: any) => ({
            id: `post_${args.data.slug}`,
            categoryId: "cat_mock_1",
            ...args.data,
          })),
        },
        postRevision: {
          create: vi.fn(async (args: any) => ({
            id: `rev_${args.data.slug}`,
            ...args.data,
          })),
        },
      };
      return cb(tx);
    });

    mockPrisma = {
      user: {
        findUnique: vi.fn(),
      },
      post: {
        findMany: vi.fn(),
        create: vi.fn(),
      },
      postRevision: {
        create: vi.fn(),
      },
      $transaction: mockTransactionFn,
    };
  });

  // Test 1: Payload loading and validation
  it("1. successfully loads and validates the external JSON payload offline", () => {
    const { payload, issues } = loadAndValidatePayload(mockPayloadPath);
    expect(issues).toHaveLength(0);
    expect(payload.articles).toHaveLength(9);
    expect(payload.totalArticles).toBe(9);

    const slugs = payload.articles.map((a) => a.existingSlug);
    expect(slugs).toContain("api-design-principles");
    expect(slugs).toContain("saas-architecture-best-practices");
    expect(slugs).toContain("react-performance-optimization");
  });

  // Test 2: Missing author ID rejection
  it("2. rejects execution when authorId is omitted or empty", async () => {
    await expect(validateAuthorEligibility(mockPrisma, "")).rejects.toThrow(
      "Author ID is required"
    );
    await expect(validateAuthorEligibility(mockPrisma, "   ")).rejects.toThrow(
      "Author ID is required"
    );
    await expect(validateAuthorEligibility(mockPrisma, undefined)).rejects.toThrow(
      "Author ID is required"
    );
  });

  // Test 3: Non-existent author rejection
  it("3. rejects execution when target author does not exist in database", async () => {
    (mockPrisma.user.findUnique as any).mockResolvedValue(null);

    await expect(
      validateAuthorEligibility(mockPrisma, "usr_nonexistent")
    ).rejects.toThrow("Target author with User.id 'usr_nonexistent' does not exist.");
  });

  // Test 4: Ineligible author rejection
  it("4. rejects execution when user is neither a blog writer nor an admin", async () => {
    (mockPrisma.user.findUnique as any).mockResolvedValue({
      id: "usr_regular",
      name: "Regular User",
      email: "user@example.com",
      role: "USER",
      isBlogWriter: false,
    });

    await expect(
      validateAuthorEligibility(mockPrisma, "usr_regular")
    ).rejects.toThrow("must have isBlogWriter=true or role='ADMIN'");
  });

  // Test 5: Eligible author acceptance (isBlogWriter === true)
  it("5. accepts author with role='USER' when isBlogWriter is true", async () => {
    (mockPrisma.user.findUnique as any).mockResolvedValue({
      id: "usr_writer",
      name: "Staff Writer",
      email: "writer@aformix.com",
      role: "USER",
      isBlogWriter: true,
    });

    const user = await validateAuthorEligibility(mockPrisma, "usr_writer");
    expect(user.id).toBe("usr_writer");
    expect(user.isBlogWriter).toBe(true);
  });

  // Test 6: Eligible author acceptance (role === 'ADMIN')
  it("6. accepts author with role='ADMIN' even if isBlogWriter is false", async () => {
    (mockPrisma.user.findUnique as any).mockResolvedValue({
      id: "usr_admin",
      name: "Lead Admin",
      email: "admin@aformix.com",
      role: "ADMIN",
      isBlogWriter: false,
    });

    const user = await validateAuthorEligibility(mockPrisma, "usr_admin");
    expect(user.id).toBe("usr_admin");
    expect(user.role).toBe("ADMIN");
  });

  // Test 7: Duplicate slug detection in payload fixture
  it("7. detects duplicate slugs within payload fixture and aborts validation", () => {
    const fixture = createValidPayloadFixture();
    const fixtureWithDuplicate: ImportPayloadData = {
      ...fixture,
      articles: [
        fixture.articles[0],
        {
          ...fixture.articles[1],
          existingSlug: fixture.articles[0].existingSlug,
          prismaPostFields: {
            ...fixture.articles[1].prismaPostFields,
            slug: fixture.articles[0].existingSlug,
          },
        },
      ],
    };

    const issues = validatePayloadStructure(fixtureWithDuplicate);
    expect(issues.some((i) => i.message.includes("Duplicate slug"))).toBe(true);
  });

  // Test 8: Target slug collision detection aborts entire batch
  it("8. aborts import without writing when any target slug already exists in database", async () => {
    (mockPrisma.user.findUnique as any).mockResolvedValue({
      id: "usr_admin",
      name: "Admin",
      email: "admin@aformix.com",
      role: "ADMIN",
      isBlogWriter: false,
    });

    (mockPrisma.post.findMany as any).mockResolvedValue([
      { slug: "saas-architecture-best-practices" },
    ]);

    const result = await runEditorialImport(mockPrisma, {
      payloadPath: mockPayloadPath,
      authorId: "usr_admin",
      executeWrite: true,
      dryRun: false,
    });

    expect(result.success).toBe(false);
    expect(result.slugCollisions).toContain("saas-architecture-best-practices");
    expect(result.abortedReason).toContain("Slug collision detected");
    expect(mockTransactionFn).not.toHaveBeenCalled();
  });

  // Test 9: Enforces draft-only status invariant
  it("9. fails validation if any post status is not strictly 'DRAFT'", () => {
    const fixture = createValidPayloadFixture();
    const invalidPayload: ImportPayloadData = {
      ...fixture,
      articles: [
        {
          ...fixture.articles[0],
          prismaPostFields: {
            ...fixture.articles[0].prismaPostFields,
            status: "PUBLISHED" as any,
          },
        },
      ],
    };

    const issues = validatePayloadStructure(invalidPayload);
    expect(issues.some((i) => i.field === "status")).toBe(true);
  });

  // Test 10: Enforces null publication and review timestamps
  it("10. fails validation if publication or review timestamps are non-null", () => {
    const fixture = createValidPayloadFixture();
    const invalidPayload: ImportPayloadData = {
      ...fixture,
      articles: [
        {
          ...fixture.articles[0],
          prismaPostFields: {
            ...fixture.articles[0].prismaPostFields,
            publishedAt: new Date().toISOString() as any,
            submittedAt: new Date().toISOString() as any,
          },
        },
      ],
    };

    const issues = validatePayloadStructure(invalidPayload);
    expect(issues.some((i) => i.field === "publishedAt")).toBe(true);
    expect(issues.some((i) => i.field === "reviewLifecycle")).toBe(true);
  });

  // Test 11: Reading-time calculation consistency
  it("11. verifies reading-time matches application convention for all complete bodies", () => {
    const fixture = createValidPayloadFixture();
    fixture.articles.forEach((art) => {
      const calculated = calculateReadingTime(art.prismaPostFields.content);
      expect(art.prismaPostFields.readingTime).toBe(calculated);
    });
  });

  // Test 12: Dry-run safety: verifies zero write calls made when executeWrite is false
  it("12. verifies dry-run mode performs zero database write calls", async () => {
    (mockPrisma.user.findUnique as any).mockResolvedValue({
      id: "usr_admin",
      name: "Admin",
      email: "admin@aformix.com",
      role: "ADMIN",
      isBlogWriter: true,
    });
    (mockPrisma.post.findMany as any).mockResolvedValue([]);

    const result = await runEditorialImport(mockPrisma, {
      payloadPath: mockPayloadPath,
      authorId: "usr_admin",
      executeWrite: false,
      dryRun: true,
    });

    expect(result.success).toBe(true);
    expect(result.mode).toBe("DRY_RUN");
    expect(result.totalArticles).toBe(9);
    expect(mockTransactionFn).not.toHaveBeenCalled();
    expect(mockPrisma.post.create).not.toHaveBeenCalled();
    expect(mockPrisma.postRevision.create).not.toHaveBeenCalled();
  });

  // Test 13: Transactional write mode executes batch creation when explicitly authorized
  it("13. creates 9 DRAFT posts and 9 baseline revisions in one transaction when authorized", async () => {
    (mockPrisma.user.findUnique as any).mockResolvedValue({
      id: "usr_admin",
      name: "Admin",
      email: "admin@aformix.com",
      role: "ADMIN",
      isBlogWriter: true,
    });
    (mockPrisma.post.findMany as any).mockResolvedValue([]);

    const result = await runEditorialImport(mockPrisma, {
      payloadPath: mockPayloadPath,
      authorId: "usr_admin",
      executeWrite: true,
      dryRun: false,
    });

    expect(result.success).toBe(true);
    expect(result.mode).toBe("TRANSACTIONAL_WRITE");
    expect(result.totalArticles).toBe(9);
    expect(result.importedPosts).toHaveLength(9);
    expect(mockTransactionFn).toHaveBeenCalledTimes(1);

    // Verify all created posts have status DRAFT
    result.importedPosts?.forEach((p) => {
      expect(p.status).toBe("DRAFT");
    });
  });

  // Test 14: Transaction failure on fifth post forces rollback and returns structured error
  it("14. rolls back entire transaction if post creation fails on the fifth post", async () => {
    (mockPrisma.user.findUnique as any).mockResolvedValue({
      id: "usr_admin",
      name: "Admin",
      email: "admin@aformix.com",
      role: "ADMIN",
      isBlogWriter: true,
    });
    (mockPrisma.post.findMany as any).mockResolvedValue([]);

    let postCallCount = 0;
    mockTransactionFn.mockImplementation(async (cb: any, _opts?: any) => {
      const tx = {
        post: {
          create: vi.fn(async (args: any) => {
            postCallCount++;
            if (postCallCount === 5) {
              throw new Error("Disk I/O failure on post #5");
            }
            return {
              id: `post_${args.data.slug}`,
              categoryId: "cat_mock",
              ...args.data,
            };
          }),
        },
        postRevision: {
          create: vi.fn(async (args: any) => ({
            id: `rev_${args.data.slug}`,
            ...args.data,
          })),
        },
      };
      return cb(tx);
    });

    const result = await runEditorialImport(mockPrisma, {
      payloadPath: mockPayloadPath,
      authorId: "usr_admin",
      executeWrite: true,
      dryRun: false,
    });

    expect(result.success).toBe(false);
    expect(result.abortedReason).toContain("Disk I/O failure on post #5");
    expect(result.abortedReason).toContain("Transactional write failed and was rolled back");
    expect(postCallCount).toBe(5);
  });

  // Test 15: Baseline revision creation failure aborts transaction
  it("15. rolls back entire transaction if baseline revision creation fails", async () => {
    (mockPrisma.user.findUnique as any).mockResolvedValue({
      id: "usr_admin",
      name: "Admin",
      email: "admin@aformix.com",
      role: "ADMIN",
      isBlogWriter: true,
    });
    (mockPrisma.post.findMany as any).mockResolvedValue([]);

    mockTransactionFn.mockImplementation(async (cb: any, _opts?: any) => {
      const tx = {
        post: {
          create: vi.fn(async (args: any) => ({
            id: `post_${args.data.slug}`,
            categoryId: "cat_mock_1",
            ...args.data,
          })),
        },
        postRevision: {
          create: vi.fn(async () => {
            throw new Error("Foreign key violation on PostRevision.authorId");
          }),
        },
      };
      return cb(tx);
    });

    const result = await runEditorialImport(mockPrisma, {
      payloadPath: mockPayloadPath,
      authorId: "usr_admin",
      executeWrite: true,
      dryRun: false,
    });

    expect(result.success).toBe(false);
    expect(result.abortedReason).toContain("Foreign key violation on PostRevision.authorId");
    expect(result.abortedReason).toContain("Transactional write failed and was rolled back");
  });

  // Test 16: Exact baseline revision field mapping verification
  it("16. verifies exact field mapping passed to baseline PostRevision creation", async () => {
    (mockPrisma.user.findUnique as any).mockResolvedValue({
      id: "usr_verified_author",
      name: "Verified Author",
      email: "author@aformix.com",
      role: "ADMIN",
      isBlogWriter: true,
    });
    (mockPrisma.post.findMany as any).mockResolvedValue([]);

    const revisionCreatedCalls: any[] = [];
    mockTransactionFn.mockImplementation(async (cb: any, opts?: any) => {
      // Verify transaction options passed
      expect(opts).toEqual({ maxWait: 10000, timeout: 30000 });

      const tx = {
        post: {
          create: vi.fn(async (args: any) => ({
            id: `post_${args.data.slug}`,
            categoryId: "cat_resolved_123",
            ...args.data,
          })),
        },
        postRevision: {
          create: vi.fn(async (args: any) => {
            revisionCreatedCalls.push(args.data);
            return {
              id: `rev_${args.data.slug}`,
              ...args.data,
            };
          }),
        },
      };
      return cb(tx);
    });

    const result = await runEditorialImport(mockPrisma, {
      payloadPath: mockPayloadPath,
      authorId: "usr_verified_author",
      executeWrite: true,
      dryRun: false,
    });

    expect(result.success).toBe(true);
    expect(revisionCreatedCalls).toHaveLength(9);

    const firstRev = revisionCreatedCalls[0];
    expect(firstRev).toEqual({
      postId: "post_api-design-principles",
      title: "API Design Principles for Modern Web Applications",
      slug: "api-design-principles",
      excerpt: expect.stringContaining("A comprehensive production blueprint"),
      content: expect.stringContaining("# API Design Principles"),
      featuredImage: null,
      status: "DRAFT",
      seoTitle: "API Design Principles for Modern Web Applications | Aformix",
      seoDescription: expect.stringContaining("Comprehensive engineering guide"),
      seoKeywords: "API",
      readingTime: expect.any(Number),
      categoryId: "cat_resolved_123",
      authorId: "usr_verified_author",
    });
  });

  // Test 17: CLI argument parser handles malformed flags and missing values
  it("17. CLI argument parser handles valid, malformed, and missing flags safely", () => {
    // Valid standard invocation
    const valid = parseCliArguments([
      "--author-id=usr_123",
      "--payload=/path/to/payload.json",
      "--execute-write",
    ]);
    expect(valid.authorId).toBe("usr_123");
    expect(valid.payloadPath).toBe("/path/to/payload.json");
    expect(valid.executeWrite).toBe(true);
    expect(valid.dryRun).toBe(false);
    expect(valid.errors).toHaveLength(0);

    // Malformed --execute-write=true must not enable write mode
    const malformedWrite = parseCliArguments([
      "--author-id=usr_123",
      "--payload=/path/to/payload.json",
      "--execute-write=true",
    ]);
    expect(malformedWrite.executeWrite).toBe(false);
    expect(malformedWrite.dryRun).toBe(true);
    expect(
      malformedWrite.errors.some((e) => e.includes("--execute-write=true"))
    ).toBe(true);

    // Missing author-id value
    const missingAuthorVal = parseCliArguments([
      "--author-id=",
      "--payload=/path/to/payload.json",
    ]);
    expect(
      missingAuthorVal.errors.some((e) => e.includes("Missing value for argument: --author-id"))
    ).toBe(true);

    // Missing payload flag entirely
    const missingPayloadFlag = parseCliArguments(["--author-id=usr_123"]);
    expect(
      missingPayloadFlag.errors.some((e) => e.includes("Missing required argument: --payload"))
    ).toBe(true);

    // --dry-run passed after --execute-write overrides to safe dry-run mode
    const override = parseCliArguments([
      "--author-id=usr_123",
      "--payload=/path/to/payload.json",
      "--execute-write",
      "--dry-run",
    ]);
    expect(override.executeWrite).toBe(false);
    expect(override.dryRun).toBe(true);
  });

  // Test 18: Simulated missing-column error during author validation
  it("18. handles simulated missing-column error during author validation gracefully", async () => {
    (mockPrisma.user.findUnique as any).mockRejectedValue(
      new Error(
        "The column User.isBlogWriter does not exist in the current database. (P2022)"
      )
    );

    const result = await runEditorialImport(mockPrisma, {
      payloadPath: mockPayloadPath,
      authorId: "usr_admin",
    });

    expect(result.success).toBe(false);
    expect(result.abortedReason).toContain("User.isBlogWriter does not exist");
  });

  // Test 19: Slug mismatch between existingSlug and prismaPostFields.slug
  it("19. detects slug mismatch between existingSlug and prismaPostFields.slug", () => {
    const fixture = createValidPayloadFixture();
    const fixtureWithMismatch: ImportPayloadData = {
      ...fixture,
      articles: [
        {
          ...fixture.articles[0],
          existingSlug: "api-design-principles",
          prismaPostFields: {
            ...fixture.articles[0].prismaPostFields,
            slug: "mismatched-slug",
          },
        },
      ],
    };

    const issues = validatePayloadStructure(fixtureWithMismatch);
    expect(issues.some((i) => i.field === "slugMismatch")).toBe(true);
  });

  // Test 20: Slug collision detection on boundary slugs (first and last articles)
  it("20. aborts when collision occurs on boundary slugs (first or last article)", async () => {
    (mockPrisma.user.findUnique as any).mockResolvedValue({
      id: "usr_admin",
      name: "Admin",
      email: "admin@aformix.com",
      role: "ADMIN",
      isBlogWriter: true,
    });

    // First slug collision
    (mockPrisma.post.findMany as any).mockResolvedValueOnce([
      { slug: "api-design-principles" },
    ]);
    const res1 = await runEditorialImport(mockPrisma, {
      payloadPath: mockPayloadPath,
      authorId: "usr_admin",
    });
    expect(res1.success).toBe(false);
    expect(res1.slugCollisions).toEqual(["api-design-principles"]);

    // Last slug collision
    (mockPrisma.post.findMany as any).mockResolvedValueOnce([
      { slug: "typescript-best-practices" },
    ]);
    const res2 = await runEditorialImport(mockPrisma, {
      payloadPath: mockPayloadPath,
      authorId: "usr_admin",
    });
    expect(res2.success).toBe(false);
    expect(res2.slugCollisions).toEqual(["typescript-best-practices"]);

    // Both first and last collisions simultaneously
    (mockPrisma.post.findMany as any).mockResolvedValueOnce([
      { slug: "api-design-principles" },
      { slug: "typescript-best-practices" },
    ]);
    const res3 = await runEditorialImport(mockPrisma, {
      payloadPath: mockPayloadPath,
      authorId: "usr_admin",
    });
    expect(res3.success).toBe(false);
    expect(res3.slugCollisions).toHaveLength(2);
  });

  // Test 21: Missing or invalid payload path handling
  it("21. rejects execution when payload path is missing or file does not exist", async () => {
    expect(() => loadAndValidatePayload("")).toThrow("Missing required payload path");
    expect(() => loadAndValidatePayload(undefined)).toThrow("Missing required payload path");

    (fs.existsSync as any).mockReturnValue(false);
    expect(() => loadAndValidatePayload("/nonexistent/file.json")).toThrow(
      "External payload file not found"
    );

    const result = await runEditorialImport(mockPrisma, {
      payloadPath: "/nonexistent/file.json",
      authorId: "usr_admin",
    });
    expect(result.success).toBe(false);
    expect(result.abortedReason).toContain("External payload file not found");
  });

  // Test 22: Safe masked database target parsing
  it("22. parses and masks datasource connection targets safely without leaking credentials", () => {
    // Standard Supabase pooled connection string
    const target1 = parseMaskedDatabaseTarget(
      "postgresql://postgres.project:SuperSecretPassword123@aws-0-eu-central-1.pooler.supabase.com:6543/postgres?sslmode=require"
    );
    expect(target1.success).toBe(true);
    expect(target1.maskedHost).toContain("pooler.supabase.com:6543");
    expect(target1.maskedHost).not.toContain("SuperSecretPassword123");
    expect(target1.maskedHost).not.toContain("postgres.project");
    expect(target1.databaseName).toBe("postgres");

    // Localhost connection string
    const target2 = parseMaskedDatabaseTarget(
      "postgresql://root:secret@localhost:5432/aformix_db"
    );
    expect(target2.success).toBe(true);
    expect(target2.maskedHost).toBe("localhost:5432");
    expect(target2.databaseName).toBe("aformix_db");

    // Empty or invalid inputs
    expect(parseMaskedDatabaseTarget(undefined).success).toBe(false);
    expect(parseMaskedDatabaseTarget("").success).toBe(false);
    expect(parseMaskedDatabaseTarget("not-a-valid-url").success).toBe(false);

    // Hostname masking helper
    expect(maskHostname("localhost")).toBe("localhost");
    expect(maskHostname("127.0.0.1")).toBe("127.0.0.1");
    expect(maskHostname("db.example.com")).toBe("d***.example.com");
  });

  // Test 23: Target schema preflight verification detects missing elements
  it("23. schema verification detects missing migrations or columns via queryRaw", async () => {
    // Case A: Missing migration in _prisma_migrations
    const mockPrismaWithRaw: ImportPrismaClient = {
      ...mockPrisma,
      $queryRaw: vi.fn(async (strings: TemplateStringsArray) => {
        const query = strings.join(" ");
        if (query.includes("_prisma_migrations")) {
          return []; // Migration missing
        }
        if (query.includes("information_schema")) {
          return [
            { table_name: "User", column_name: "isBlogWriter" },
            { table_name: "Post", column_name: "rejectionReason" },
            { table_name: "Post", column_name: "reviewedAt" },
            { table_name: "Post", column_name: "reviewerId" },
            { table_name: "Post", column_name: "submittedAt" },
          ];
        }
        return [];
      }) as any,
    };

    const resA = await verifyTargetSchema(mockPrismaWithRaw);
    expect(resA.valid).toBe(false);
    expect(resA.status).toBe("FAILED");
    expect(
      resA.missingElements.some((e) => e.includes("_prisma_migrations"))
    ).toBe(true);

    // Case B: Missing columns in information_schema
    const mockPrismaMissingCols: ImportPrismaClient = {
      ...mockPrisma,
      $queryRaw: vi.fn(async (strings: TemplateStringsArray) => {
        const query = strings.join(" ");
        if (query.includes("_prisma_migrations")) {
          return [{ migration_name: "20261022104000_add_blog_review_workflow", finished_at: new Date() }];
        }
        if (query.includes("information_schema")) {
          return []; // Missing all columns
        }
        return [];
      }) as any,
    };

    const resB = await verifyTargetSchema(mockPrismaMissingCols);
    expect(resB.valid).toBe(false);
    expect(resB.status).toBe("FAILED");
    expect(
      resB.missingElements.some((e) => e.includes("Post.rejectionReason"))
    ).toBe(true);

    // Case C: Preflight statement explicitly noted
    expect(resA.preflightStatement).toContain(
      "has not been run against a live database"
    );
  });

  // Test 24: Proves schema preflight runs before author and slug queries
  it("24. aborts execution in runEditorialImport when schema preflight fails prior to author or slug queries", async () => {
    const authorFindUniqueSpy = vi.fn();
    const postFindManySpy = vi.fn();
    const mockPrismaSchemaFailing: ImportPrismaClient = {
      user: {
        findUnique: authorFindUniqueSpy,
      },
      post: {
        findMany: postFindManySpy,
        create: vi.fn(),
      },
      postRevision: {
        create: vi.fn(),
      },
      $transaction: vi.fn(),
      $queryRaw: vi.fn(async () => []) as any, // Returns empty, causing migration check to fail
    };

    const result = await runEditorialImport(mockPrismaSchemaFailing, {
      payloadPath: mockPayloadPath,
      authorId: "usr_admin",
    });

    expect(result.success).toBe(false);
    expect(result.abortedReason).toContain("Database schema verification failed");
    expect(result.schemaPreflight?.valid).toBe(false);
    expect(authorFindUniqueSpy).not.toHaveBeenCalled();
    expect(postFindManySpy).not.toHaveBeenCalled();
  });
});
