import type { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import BlogClient from "@/components/blog/BlogClient";

export const metadata: Metadata = generateSEO({
  title: "Blog | Aformix",
  description:
    "Notes and articles from Aformix on building software products and systems.",
  path: "/blog",
  noIndex: true,
  follow: true,
  keywords: [
    "Blog",
    "software products",
    "systems",
  ],
});

export default function BlogPage() {
  return <BlogClient />;
}