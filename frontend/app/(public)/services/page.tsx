import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { generateSEO } from "@/lib/seo";
import { engagementPaths } from "@/constants/pricingData";
import { SITE_URL } from "@/constants/seo";

export const metadata: Metadata = generateSEO({
  title: "Engineering Engagements: Build, Rebuild, Scale | Aformix",
  description:
    "Selected engineering engagements from Aformix: Build, Rebuild, and Scale. Aformix's own products come first; engagements are taken selectively.",
  path: "/services",
  keywords: ["Aformix", "software engineering", "build", "rebuild", "scale"],
  image: "https://www.aformix.com/opengraph-image",
  imageAlt: "Aformix Engineering Engagements",
});

export default function ServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/services#webpage`,
    url: `${SITE_URL}/services`,
    name: "Engineering Engagements: Build, Rebuild, Scale | Aformix",
    description:
      "Selected engineering engagements from Aformix: Build, Rebuild, and Scale. Aformix's own products come first; engagements are taken selectively.",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  return (
    <div className="min-h-screen pt-28 pb-20 md:pt-36 md:pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-16 text-center sm:text-left">
          <span className="text-xs font-mono uppercase tracking-wider text-[var(--color-primary)]">
            Engineering Engagements
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[var(--color-text)] tracking-tight mt-3 mb-6">
            Engineering engagements
          </h1>
          <p className="text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed">
            Selected engineering engagements from Aformix: Build, Rebuild, and Scale. Aformix&apos;s own products come first; engagements are taken selectively. Aformix builds its own software products and also takes on client work: custom web development, WordPress development, SEO, and software and SaaS engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {engagementPaths.map((path) => (
            <article
              key={path.id}
              className={`relative flex flex-col rounded-2xl border p-6 md:p-8 transition-all duration-300 ${
                path.recommended
                  ? "border-[#009FA8] shadow-xl hover:shadow-2xl"
                  : "border-[var(--color-border)] hover:border-[var(--color-border-hover)] hover:shadow-lg"
              }`}
              style={{ backgroundColor: "var(--color-surface)" }}
            >
              {path.recommended && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
                  <span className="bg-[#009FA8] text-[#11134D] text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-full shadow-sm whitespace-nowrap">
                    Recommended
                  </span>
                </div>
              )}

              <h2 className="text-2xl font-black tracking-wider text-[var(--color-text)] uppercase mb-3 mt-1">
                {path.title}
              </h2>

              <p className="text-[var(--color-text-muted)] text-sm sm:text-base leading-relaxed mb-6 min-h-[48px]">
                {path.description}
              </p>

              <div className="border-t border-[var(--color-border)] mb-6" />

              <ul className="flex-grow space-y-3.5 mb-8">
                {path.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check
                      className="mt-0.5 h-4 w-4 text-[var(--color-primary)] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-sm text-[var(--color-text)] leading-snug">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={path.href}
                className={
                  path.recommended
                    ? "btn-pricing-rebuild text-center block py-3.5 px-6 rounded-xl font-semibold text-sm transition-all duration-300"
                    : "w-full text-center block py-3.5 px-6 rounded-xl font-semibold text-sm transition-all duration-300 border border-[var(--color-border)] text-[var(--color-text)] hover:bg-[#009FA8] hover:text-[#11134D] hover:border-[#009FA8] shadow-sm hover:shadow-md transform hover:-translate-y-1"
                }
              >
                <span>{path.cta}</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
