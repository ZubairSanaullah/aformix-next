import { describe, it, expect } from "vitest";
import {
  FEATURED_IMAGE_ALT_MAP,
  getFeaturedImageAlt,
} from "../featured-image-alt";

describe("Featured Image Alt Text Helper", () => {
  const EXPECTED_MAPPINGS: Record<string, string> = {
    "api-design-principles":
      "Technical diagram showing REST API resources, request flows, pagination, and reliability controls.",
    "digital-transformation-business-case":
      "Diagram comparing disconnected manual business processes with a connected digital workflow.",
    "kubernetes-cloud-native":
      "Kubernetes architecture diagram showing application pods, health probes, resource boundaries, and rolling deployments.",
    "react-native-mobile-development":
      "Diagram illustrating shared React Native application logic across iOS and Android with offline synchronization.",
    "react-performance-optimization":
      "Diagram illustrating React component rendering, performance profiling, and list virtualization.",
    "saas-architecture-best-practices":
      "SaaS architecture diagram showing tenant isolation, shared data services, and background worker queues.",
    "saas-security-checklist":
      "SaaS security diagram illustrating identity controls, tenant boundaries, and audit trails.",
    "seo-strategy-saas":
      "Website architecture diagram connecting educational content, solution pages, and conversion pages.",
    "typescript-best-practices":
      "TypeScript diagram illustrating strict typing, runtime validation, and exhaustive branching.",
  };

  it("registers exactly nine editorial draft image descriptions", () => {
    const keys = Object.keys(FEATURED_IMAGE_ALT_MAP);
    expect(keys).toHaveLength(9);
    expect(keys.sort()).toEqual(Object.keys(EXPECTED_MAPPINGS).sort());
  });

  it("returns the exact descriptive alt text for each of the nine registered slugs", () => {
    for (const [slug, expectedAlt] of Object.entries(EXPECTED_MAPPINGS)) {
      const result = getFeaturedImageAlt(slug, "Fallback Title");
      expect(result).toBe(expectedAlt);
      expect(result).not.toBe("Fallback Title");
    }
  });

  it("safely falls back to the provided title for unknown slugs", () => {
    const fallbackTitle = "Custom Legacy Post Title";
    const result = getFeaturedImageAlt("unknown-legacy-slug", fallbackTitle);
    expect(result).toBe(fallbackTitle);
  });

  it("safely falls back to title when slug is undefined or null", () => {
    expect(getFeaturedImageAlt(undefined, "Sample Title")).toBe("Sample Title");
    expect(getFeaturedImageAlt(null, "Sample Title")).toBe("Sample Title");
    expect(getFeaturedImageAlt("", "Sample Title")).toBe("Sample Title");
  });

  it("provides safe generic fallback when both slug and title are absent", () => {
    expect(getFeaturedImageAlt(undefined, undefined)).toBe("Article featured image");
    expect(getFeaturedImageAlt(null, null)).toBe("Article featured image");
    expect(getFeaturedImageAlt("", "")).toBe("Article featured image");
  });

  it("verifies that zero em dashes exist in any registered alt text", () => {
    for (const [slug, alt] of Object.entries(FEATURED_IMAGE_ALT_MAP)) {
      expect(alt).not.toContain("\u2014");
      expect(alt).not.toContain("--");
      expect(slug).not.toContain("\u2014");
    }
  });
});
