import type { Metadata } from "next";
import HomeContent from "@/components/HomeContent";
import { generateSEO } from "@/lib/seo";

export const metadata: Metadata = generateSEO({
  title: "Aformix | Software Products, Systems, and IP",
  description:
    "Aformix builds software products, systems, and IP, and takes selected engineering engagements. Products: Aforden and NYMBO.",
  path: "",
  keywords: [
    "Aformix",
    "software products",
    "systems",
    "IP",
    "Aforden",
    "NYMBO",
  ],
});

export default function HomePage() {
  return <HomeContent />;
}