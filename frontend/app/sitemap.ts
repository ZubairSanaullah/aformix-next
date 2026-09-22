import type { MetadataRoute } from "next";
import { getKbSitemapEntries } from "@/lib/kb/sitemap";
import { getAllProducts } from "@/constants/productsData";

const SITE_URL = "https://aformix.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = getAllProducts();

  const productEntries: MetadataRoute.Sitemap = [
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
  ];

  try {
    const kbEntries = await getKbSitemapEntries();
    return [...productEntries, ...kbEntries];
  } catch (e) {
    return productEntries;
  }
}
