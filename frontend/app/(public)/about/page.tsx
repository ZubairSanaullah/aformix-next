import About from "@/components/About";
import { generateSEO } from "@/lib/seo";
import { SITE_URL } from "@/constants/seo";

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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/about#webpage`,
    url: `${SITE_URL}/about`,
    name: "About Aformix | Software Products, Systems, and IP",
    description:
      "Aformix builds software products, systems, and IP, and takes selected engineering engagements. Learn how we work and what we are building.",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  return (
    <div className="pt-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />
      <About showLink={false} headingLevel="h1" showDetails={true} />
    </div>
  );
}