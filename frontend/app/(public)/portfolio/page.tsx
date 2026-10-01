import type { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import Portfolio from "@/components/Portfolio";

export const metadata: Metadata = {
  ...generateSEO({
    title: "Selected Builds",
    description:
      "Things Aformix has built. These are our own builds and demos, not client engagements.",
    path: "/portfolio",
    keywords: ["Aformix", "selected builds"],
  }),
  robots: {
    index: false,
    follow: true,
  },
};

export default function PortfolioPage() {
  return (
    <main className="pt-24">
      <Portfolio />
    </main>
  );
}