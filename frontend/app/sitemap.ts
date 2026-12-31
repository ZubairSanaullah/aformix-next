import type { MetadataRoute } from "next";
import { getAllProducts } from "@/constants/productsData";
import { getAllResources } from "@/lib/resources";
import { getPublishedBlogSitemapEntries } from "@/lib/services/public-blog";

const SITE_URL = "https://www.aformix.com";
const SITE_UPDATED = "2026-10-07";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = getAllProducts();
  const resources = getAllResources();
  const blogEntries = await getPublishedBlogSitemapEntries();

  const entries: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/products`,
      lastModified: "2026-11-20",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...products
      .filter((product) => product.route !== "/nymbo")
      .map((product) => ({
        url: `${SITE_URL}${product.route}`,
        lastModified: SITE_UPDATED,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      })),
    {
      url: `${SITE_URL}/nymbo`,
      lastModified: "2026-11-20",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/nymbo/privacy-policy`,
      lastModified: "2026-10-26",
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/nymbo/terms`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/nymbo/refund-policy`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/nymbo/beta`,
      lastModified: "2026-11-19",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: "2026-11-20",
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: SITE_UPDATED,
      changeFrequency: "daily",
      priority: 0.8,
    },
    ...blogEntries.map((entry) => ({
      url: `${SITE_URL}/blog/${entry.slug}`,
      lastModified: entry.lastModified.toISOString().split("T")[0],
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    {
      url: `${SITE_URL}/contact`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/resources`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...resources.map((resource) => ({
      url: `${SITE_URL}/resources/${resource.slug}`,
      lastModified: resource.updatedAt || SITE_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: SITE_UPDATED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms-of-service`,
      lastModified: SITE_UPDATED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  return entries;
}
