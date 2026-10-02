import { generateSEO } from "@/lib/seo";
import Services from "@/components/Services";

export const metadata = generateSEO({
  title: "Capabilities | Aformix",
  description:
    "Software engineering capabilities from Aformix: build a new product, rebuild an existing one, or add engineering capacity.",
  path: "/services",
  keywords: ["Aformix", "software engineering", "product development"],
});

export default function ServicesPage() {
  return (
    <div className="pt-24">
      <Services
        ids={[1, 3, 5, 8]}
        eyebrow="Capabilities"
        heading="What we build"
        subline="Most engagements start as a Build, a Rebuild, or Scale. Pick the closest fit and tell us about your situation."
        showEngagementPaths={true}
        headingLevel="h1"
      />
    </div>
  );
}