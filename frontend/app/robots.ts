import type { MetadataRoute } from "next";

/**
 * AI crawlers and search bots given explicit crawl directive groups.
 * In robots.txt protocol, a user agent with an explicit block ignores the '*' group,
 * so existing disallows (/workspace, /api) are replicated into every group.
 */
const AI_CRAWLERS = [
  "OAI-SearchBot",
  "GPTBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Googlebot",
  "Google-Extended",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
] as const;

export default function robots(): MetadataRoute.Robots {
  const disallowedPaths = ["/workspace", "/api"];

  return {
    rules: [
      {
        userAgent: "*",
        disallow: disallowedPaths,
      },
      ...AI_CRAWLERS.map((crawler) => ({
        userAgent: crawler,
        disallow: disallowedPaths,
      })),
    ],
    sitemap: "https://www.aformix.com/sitemap.xml",
  };
}
