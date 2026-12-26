import { describe, it, expect, beforeAll, vi } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { GET } from "@/app/llms.txt/route";

vi.mock("@/lib/services/public-blog", () => ({
  getPublishedBlogSitemapEntries: vi.fn(async () =>
    [
      "saas-architecture-best-practices",
      "react-performance-optimization",
      "saas-security-checklist",
      "seo-strategy-saas",
      "react-native-mobile-development",
      "api-design-principles",
      "typescript-best-practices",
      "kubernetes-cloud-native",
    ].map((slug) => ({
      slug,
      lastModified: new Date("2026-10-07T00:00:00.000Z"),
    }))
  ),
}));

describe("Phase 9D: llms.txt & AI Crawler Rules Suite", () => {
  let llmsContent = "";

  beforeAll(async () => {
    const res = GET();
    llmsContent = await res.text();
  });

  describe("robots.ts AI Crawler Rules", () => {
    it("returns expected sitemap location", () => {
      const res = robots();
      expect(res.sitemap).toBe("https://www.aformix.com/sitemap.xml");
    });

    it("includes wildcard '*' rule disallowing /workspace and /api", () => {
      const res = robots();
      const rules = Array.isArray(res.rules) ? res.rules : [res.rules];
      const wildcardRule = rules.find((r) => r.userAgent === "*");

      expect(wildcardRule).toBeDefined();
      expect(wildcardRule?.disallow).toEqual(["/workspace", "/api"]);
    });

    it("includes explicit rules for all 9 requested AI crawler user agents", () => {
      const expectedBots = [
        "OAI-SearchBot",
        "GPTBot",
        "ChatGPT-User",
        "PerplexityBot",
        "Googlebot",
        "Google-Extended",
        "ClaudeBot",
        "Claude-SearchBot",
        "Claude-User",
      ];

      const res = robots();
      const rules = Array.isArray(res.rules) ? res.rules : [res.rules];

      for (const bot of expectedBots) {
        const botRule = rules.find((r) => r.userAgent === bot);
        expect(botRule, `Missing rule for bot: ${bot}`).toBeDefined();
        expect(botRule?.disallow).toEqual(["/workspace", "/api"]);
      }

      // Exact count check: 1 wildcard + 9 bots = 10 rule blocks
      expect(rules).toHaveLength(10);
    });

    it("does not disallow public pages for any crawler", () => {
      const res = robots();
      const rules = Array.isArray(res.rules) ? res.rules : [res.rules];

      for (const rule of rules) {
        const disallow = Array.isArray(rule.disallow) ? rule.disallow : [rule.disallow];
        expect(disallow).not.toContain("/");
        expect(disallow).not.toContain("/services");
        expect(disallow).not.toContain("/products");
        expect(disallow).not.toContain("/nymbo");
        expect(disallow).not.toContain("/nymbo/beta");
        expect(disallow).not.toContain("/about");
      }
    });
  });

  describe("llms.txt Route & Content Integrity", () => {
    it("serves HTTP 200 with text/plain; charset=utf-8", async () => {
      const response = GET();
      expect(response.status).toBe(200);
      expect(response.headers.get("Content-Type")).toBe("text/plain; charset=utf-8");
      const text = await response.text();
      expect(text.length).toBeGreaterThan(100);
    });

    it("begins with H1 Aformix and verbatim approved summary blockquote", () => {
      expect(llmsContent).toMatch(/^# Aformix\n/);
      const expectedSummary =
        "> Aformix builds its own software products and also takes on client work: custom web development, WordPress development, SEO, and software and SaaS engineering.";
      expect(llmsContent).toContain(expectedSummary);
    });

    it("every URL listed in llms.txt exists in the sitemap", async () => {
      const sitemapEntries = await sitemap();
      const sitemapUrls = new Set(sitemapEntries.map((e) => e.url));

      // Extract all Markdown URLs: [text](https://www.aformix.com/...)
      const urlRegex = /https:\/\/www\.aformix\.com[^\)\s]+/g;
      const matchedUrls = llmsContent.match(urlRegex) || [];

      expect(matchedUrls.length).toBeGreaterThan(0);

      for (const url of matchedUrls) {
        expect(
          sitemapUrls.has(url),
          `URL in llms.txt is missing from sitemap: ${url}`
        ).toBe(true);
      }
    });

    it("includes the 8 expected highest-impression article URLs", () => {
      const expectedArticles = [
        "https://www.aformix.com/blog/saas-architecture-best-practices",
        "https://www.aformix.com/blog/react-performance-optimization",
        "https://www.aformix.com/blog/saas-security-checklist",
        "https://www.aformix.com/blog/seo-strategy-saas",
        "https://www.aformix.com/blog/react-native-mobile-development",
        "https://www.aformix.com/blog/api-design-principles",
        "https://www.aformix.com/blog/typescript-best-practices",
        "https://www.aformix.com/blog/kubernetes-cloud-native",
      ];

      for (const articleUrl of expectedArticles) {
        expect(llmsContent).toContain(articleUrl);
      }
    });

    it("does not contain any forbidden terms or claims", () => {
      const forbiddenPhrases = [
        "not a web design, SEO or WordPress agency",
        "Google Play",
        "release date",
        "pricing",
        "testimoni",
      ];

      const lowerContent = llmsContent.toLowerCase();
      for (const phrase of forbiddenPhrases) {
        expect(lowerContent).not.toContain(phrase.toLowerCase());
      }
    });
  });

  describe("Sitemap Integrity", () => {
    it("contains expected URLs (mocked blog entries) and does not include llms.txt", async () => {
      const sitemapEntries = await sitemap();
      // 12 static + 1 product + 8 mocked blog + 8 resources = 29
      expect(sitemapEntries).toHaveLength(29);

      const urls = sitemapEntries.map((e) => e.url);
      expect(urls.some((u) => u.includes("llms.txt"))).toBe(false);
      expect(urls).toContain("https://www.aformix.com/resources/saas-security-checklist");
      expect(urls).toContain("https://www.aformix.com/resources/saas-mvp-scope-worksheet");
      expect(urls).toContain("https://www.aformix.com/resources/saas-tenant-isolation-checklist");
      expect(urls).toContain("https://www.aformix.com/resources/household-bills-renewals-checklist");
    });
  });
});
