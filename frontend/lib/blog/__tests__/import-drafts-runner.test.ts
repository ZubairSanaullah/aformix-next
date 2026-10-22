import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  loadAndValidatePayload,
  validatePayloadStructure,
  validateAuthorEligibility,
  checkSlugCollisions,
  runEditorialImport,
  DEFAULT_PAYLOAD_PATH,
  type ImportPrismaClient,
  type ImportPayloadData,
} from "../import-drafts-runner";
import { calculateReadingTime } from "../reading-time";

describe("Offline CMS Editorial Drafts Import Runner", () => {
  let mockPrisma: ImportPrismaClient;
  let mockTransactionFn: any;

  beforeEach(() => {
    vi.clearAllMocks();

    mockTransactionFn = vi.fn(async (cb: any) => {
      const tx = {
        post: {
          create: vi.fn(async (args: any) => ({
            id: `post_${args.data.slug}`,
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
    const { payload, issues } = loadAndValidatePayload(DEFAULT_PAYLOAD_PATH);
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

  // Test 4: Ineligible author rejection (neither blog writer nor admin)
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
    const { payload } = loadAndValidatePayload(DEFAULT_PAYLOAD_PATH);
    const fixtureWithDuplicate: ImportPayloadData = {
      ...payload,
      articles: [
        payload.articles[0],
        {
          ...payload.articles[1],
          existingSlug: payload.articles[0].existingSlug,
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

    // Mock existing post collision
    (mockPrisma.post.findMany as any).mockResolvedValue([
      { slug: "saas-architecture-best-practices" },
    ]);

    const result = await runEditorialImport(mockPrisma, {
      authorId: "usr_admin",
      executeWrite: true,
      dryRun: false,
    });

    expect(result.success).toBe(false);
    expect(result.slugCollisions).toContain("saas-architecture-best-practices");
    expect(result.abortedReason).toContain("Slug collision detected");
    // Ensure no transaction was committed
    expect(mockTransactionFn).not.toHaveBeenCalled();
  });

  // Test 9: Enforces draft-only status invariant
  it("9. fails validation if any post status is not strictly 'DRAFT'", () => {
    const { payload } = loadAndValidatePayload(DEFAULT_PAYLOAD_PATH);
    const invalidPayload: ImportPayloadData = {
      ...payload,
      articles: [
        {
          ...payload.articles[0],
          prismaPostFields: {
            ...payload.articles[0].prismaPostFields,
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
    const { payload } = loadAndValidatePayload(DEFAULT_PAYLOAD_PATH);
    const invalidPayload: ImportPayloadData = {
      ...payload,
      articles: [
        {
          ...payload.articles[0],
          prismaPostFields: {
            ...payload.articles[0].prismaPostFields,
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
    const { payload } = loadAndValidatePayload(DEFAULT_PAYLOAD_PATH);
    payload.articles.forEach((art) => {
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
      authorId: "usr_admin",
      executeWrite: false, // Dry run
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
});
