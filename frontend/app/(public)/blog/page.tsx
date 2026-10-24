import type { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import BlogClient from "@/components/blog/BlogClient";
import {
  getPublishedBlogPosts,
  formatPostForBlogClient,
} from "@/lib/services/public-blog";

export const metadata: Metadata = generateSEO({
  title: "Blog | Aformix",
  description:
    "Notes and articles from Aformix on building software products, architecture patterns, and resilient systems.",
  path: "/blog",
  noIndex: false,
  follow: true,
  keywords: [
    "Blog",
    "software products",
    "systems engineering",
    "SaaS architecture",
    "cloud native",
    "product engineering",
  ],
});

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const { posts, error } = await getPublishedBlogPosts();
  const articles = posts.map(formatPostForBlogClient);

  return (
    <BlogClient
      initialArticles={articles}
      queryError={Boolean(error)}
    />
  );
}
