/**
 * Centralized registry and helper for blog featured image alt text.
 * Provides accessible, descriptive alt text for editorial articles,
 * falling back safely to the article title for any unmapped posts.
 */

export const FEATURED_IMAGE_ALT_MAP: Record<string, string> = {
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

/**
 * Returns descriptive alt text for a blog post featured image based on slug.
 * Falls back to the provided title if no specific description is registered.
 *
 * @param slug The unique article slug
 * @param fallbackTitle The article title to fall back to if unmapped
 */
export function getFeaturedImageAlt(
  slug?: string | null,
  fallbackTitle?: string | null
): string {
  if (slug && FEATURED_IMAGE_ALT_MAP[slug]) {
    return FEATURED_IMAGE_ALT_MAP[slug];
  }
  return fallbackTitle || "Article featured image";
}
