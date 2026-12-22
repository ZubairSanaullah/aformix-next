import { describe, it, expect } from "vitest";
import nextConfig from "@/next.config";
import {
  dynamicParams,
  generateMetadata,
  generateStaticParams,
} from "@/app/(public)/resources/[slug]/page";
import { getResourceBySlug, getAllResources } from "@/lib/resources";

describe("GSC Routing Corrections: Approved Fixes Verification", () => {
  describe("1. Legacy pricing URLs & Wildcard Redirect", () => {
    it("configures a permanent 301 redirect for /pricing/:path* to /services", async () => {
      const redirects = (await nextConfig.redirects?.()) || [];
      const pricingRedirect = redirects.find(
        (r: any) => r.source === "/pricing/:path*"
      );

      expect(pricingRedirect).toBeDefined();
      expect(pricingRedirect?.destination).toBe("/services");
      expect(pricingRedirect?.statusCode).toBe(301);
    });

    it("ensures no redirect loops exist between pricing and services", async () => {
      const redirects = (await nextConfig.redirects?.()) || [];
      const pricingRedirect = redirects.find(
        (r: any) => r.source === "/pricing/:path*"
      );
      expect(pricingRedirect?.destination).not.toMatch(/^\/pricing/);
    });
  });

  describe("2. WordPress Development Service Slug Consolidation", () => {
    it("redirects /services/wordpress-development permanently (301) to /services", async () => {
      const redirects = (await nextConfig.redirects?.()) || [];
      const wpRedirect = redirects.find(
        (r: any) => r.source === "/services/wordpress-development"
      );

      expect(wpRedirect).toBeDefined();
      expect(wpRedirect?.destination).toBe("/services");
      expect(wpRedirect?.statusCode).toBe(301);
    });

    it("ensures /services/wordpress-development is removed from 410 Gone rewrites", async () => {
      const rewrites = await nextConfig.rewrites?.();
      const beforeFiles = (rewrites as any)?.beforeFiles || [];
      const wpGoneRewrite = beforeFiles.find(
        (r: any) => r.source === "/services/wordpress-development"
      );

      expect(wpGoneRewrite).toBeUndefined();
    });

    it("preserves intentional 410 Gone rewrites for other retired services", async () => {
      const rewrites = await nextConfig.rewrites?.();
      const beforeFiles = (rewrites as any)?.beforeFiles || [];

      const erpGone = beforeFiles.find(
        (r: any) => r.source === "/services/erp-solutions"
      );
      expect(erpGone).toBeDefined();
      expect(erpGone?.destination).toBe("/gone");

      const crmGone = beforeFiles.find(
        (r: any) => r.source === "/services/crm-development"
      );
      expect(crmGone).toBeDefined();
      expect(crmGone?.destination).toBe("/gone");
    });

    it.each([
      "/services/seo",
      "/services/portfolio-websites",
      "/services/web-application-development",
    ])("redirects %s permanently (301) to /services and removes any 410 rewrite", async (source) => {
      const redirects = (await nextConfig.redirects?.()) || [];
      const redirectRule = redirects.find((r: any) => r.source === source);

      expect(redirectRule).toBeDefined();
      expect(redirectRule?.destination).toBe("/services");
      expect(redirectRule?.statusCode).toBe(301);

      const rewrites = await nextConfig.rewrites?.();
      const beforeFiles = (rewrites as any)?.beforeFiles || [];
      const goneRewrite = beforeFiles.find((r: any) => r.source === source);
      expect(goneRewrite).toBeUndefined();
    });
  });

  describe("3. Retired Resource URLs & Not-Found Handling", () => {
    it("restricts dynamic parameters with dynamicParams = false", () => {
      expect(dynamicParams).toBe(false);
    });

    it("does not include retired resources in generateStaticParams", async () => {
      const params = await generateStaticParams();
      const slugs = params.map((p) => p.slug);

      expect(slugs).not.toContain("landing-page-checklist");
      expect(slugs).not.toContain("wordpress-guide");

      const activeResources = getAllResources();
      expect(slugs).toHaveLength(activeResources.length);
      for (const res of activeResources) {
        expect(slugs).toContain(res.slug);
      }
    });

    it("verifies retired resource slugs return undefined in the resource catalog", () => {
      expect(getResourceBySlug("landing-page-checklist")).toBeUndefined();
      expect(getResourceBySlug("wordpress-guide")).toBeUndefined();
    });

    it("throws notFound() in generateMetadata for retired resource 'landing-page-checklist'", async () => {
      await expect(
        generateMetadata({
          params: Promise.resolve({ slug: "landing-page-checklist" }),
        })
      ).rejects.toThrow();
    });

    it("throws notFound() in generateMetadata for retired resource 'wordpress-guide'", async () => {
      await expect(
        generateMetadata({
          params: Promise.resolve({ slug: "wordpress-guide" }),
        })
      ).rejects.toThrow();
    });

    it("preserves valid metadata generation for existing active resources", async () => {
      const validMeta = await generateMetadata({
        params: Promise.resolve({
          slug: "4-step-seo-framework-business-owners",
        }),
      });

      expect(validMeta).toBeDefined();
      expect(validMeta.title).toEqual({
        absolute: "The Complete 4-Step SEO Framework | Aformix",
      });
      expect(validMeta.alternates?.canonical).toBe(
        "https://www.aformix.com/resources/4-step-seo-framework-business-owners"
      );
      expect(validMeta.robots).toEqual({
        index: true,
        follow: true,
      });
    });
  });
});
