import type { MetadataRoute } from "next";
import { getAllProducts } from "@/constants/productsData";
import { getAllResources } from "@/lib/resources";

const SITE_URL = "https://www.aformix.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = getAllProducts();
  const resources = getAllResources();

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/products`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...products.map((product) => ({
      url: `${SITE_URL}${product.route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    {
      url: `${SITE_URL}/services`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/pricing`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms-of-service`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/resources`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...resources.map((resource) => {
      const updatedAtDate = resource.updatedAt ? new Date(resource.updatedAt) : null;
      const isValidDate = updatedAtDate instanceof Date && !isNaN(updatedAtDate.getTime());

      return {
        url: `${SITE_URL}/resources/${resource.slug}`,
        ...(isValidDate ? { lastModified: updatedAtDate } : {}),
        changeFrequency: "monthly" as const,
        priority: 0.5,
      };
    }),
  ];

  return staticEntries;
}
