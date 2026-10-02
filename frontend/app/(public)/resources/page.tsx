import type { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import ResourcesClient from "@/components/resources/ResourcesClient";

export const metadata: Metadata = {
  ...generateSEO({
    title: "Free Resources | Aformix",
    description:
      "Free guides and downloadable PDFs from Aformix on SEO basics, AI automation, and AI prompts for business owners.",
    path: "/resources",
    keywords: ["resources", "downloadable guides", "SEO resources", "marketing templates"],
  }),
  robots: {
    index: true,
    follow: true,
  },
};

export default function ResourcesPage() {
  return <ResourcesClient />;
}
