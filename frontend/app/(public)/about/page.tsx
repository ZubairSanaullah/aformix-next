import About from "@/components/About";
import { generateSEO } from "@/lib/seo";

export const metadata = generateSEO({
  title: "About Aformix | Product Studio",
  description:
    "Aformix is a product studio building software, systems, and digital products, and sharing the real process along the way.",
  path: "/about",
  keywords: [
    "About Aformix",
  ],
});

export default function AboutPage() {
  return (
    <div className="pt-24">
      <About showLink={false} headingLevel="h1" showDetails={true} />
    </div>
  );
}