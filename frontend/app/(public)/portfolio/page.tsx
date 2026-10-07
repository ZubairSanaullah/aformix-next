import type { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import Portfolio from "@/components/Portfolio";

export const metadata: Metadata = generateSEO({
  title: "Selected Builds | Aformix",
  description:
    "Things Aformix has built. These are our own builds and demos, not client engagements.",
  path: "/portfolio",
  noIndex: true,
  follow: true,
  keywords: ["Aformix", "selected builds"],
});

export default function PortfolioPage() {
  return (
    <main className="pt-24">
      <Portfolio />
    </main>
  );
}