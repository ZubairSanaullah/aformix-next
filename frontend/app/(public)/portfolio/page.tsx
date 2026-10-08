import type { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import Portfolio from "@/components/Portfolio";

export const metadata: Metadata = generateSEO({
  title: "Practice builds | Aformix",
  description:
    "Practice projects built while learning and sharpening skills.",
  path: "/portfolio",
  noIndex: true,
  follow: true,
  keywords: ["Aformix", "practice builds"],
});

export default function PortfolioPage() {
  return (
    <main className="pt-24">
      <Portfolio />
    </main>
  );
}