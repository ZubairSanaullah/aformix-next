import About from "@/components/About";
import { generateSEO } from "@/lib/seo";

export const metadata = generateSEO({
  title: "About Aformix | Software Products, Systems, and IP",
  description:
    "Aformix builds software products, systems, and IP, and takes selected engineering engagements. Learn how we work and what we are building.",
  path: "/about",
  keywords: [
    "About Aformix",
    "software products",
    "systems",
    "IP",
    "engineering engagements",
  ],
});

export default function AboutPage() {
  return (
    <div className="pt-24">
      <About showLink={false} headingLevel="h1" showDetails={true} />
    </div>
  );
}