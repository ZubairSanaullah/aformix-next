import type { Metadata } from "next";
import Link from "next/link";
import {
  Check,
  ArrowRight,
  Code2,
  Globe,
  Search,
  Server,
  Layers,
  RefreshCw,
  TrendingUp,
} from "lucide-react";
import { generateSEO } from "@/lib/seo";
import { SITE_URL } from "@/constants/seo";
import { productsData } from "@/constants/productsData";

export const metadata: Metadata = generateSEO({
  title: "Web, WordPress & SaaS Engineering Engagements | Aformix",
  description:
    "Selected engineering engagements from Aformix: custom web, WordPress, technical SEO and SaaS development for founders and product teams.",
  path: "/services",
  keywords: [
    "Aformix",
    "software engineering",
    "custom web development",
    "WordPress development",
    "technical SEO",
    "SaaS engineering",
    "build",
    "rebuild",
    "scale",
  ],
  image: "https://www.aformix.com/opengraph-image",
  imageAlt: "Aformix Engineering Engagements",
});

interface EngagementCard {
  id: string;
  tag: string;
  heading: string;
  intro: string;
  body: string;
  bullets: string[];
  closingLine: string;
  badge?: string;
  recommended?: boolean;
  cta: string;
  href: string;
  icon: typeof Layers;
}

const engagementCards: EngagementCard[] = [
  {
    id: "build",
    tag: "BUILD",
    heading: "Build something new.",
    intro: "For new websites, applications, and software products.",
    body: "Start here when you have a new idea, a defined business need, or a product that needs to move from planning into development.",
    bullets: [
      "Custom website and landing page development",
      "Web application and SaaS development",
      "Product implementation and backend engineering",
      "WordPress website development",
    ],
    closingLine:
      "A fit for new projects with a defined scope and agreed milestones.",
    cta: "Discuss a Build",
    href: "/contact?plan=build",
    icon: Layers,
  },
  {
    id: "rebuild",
    tag: "REBUILD",
    badge: "Recommended",
    recommended: true,
    heading: "Improve what already exists.",
    intro:
      "For websites and software products that need meaningful improvement.",
    body: "Rebuild is recommended when an existing website or product needs attention to its structure, maintainability, performance, user experience, or technical foundations. It is a starting point for improvement, not a recommendation to replace everything.",
    bullets: [
      "Website redesign and redevelopment",
      "WordPress improvements and rebuilds",
      "Codebase refactoring and modernization",
      "Technical SEO and on-page SEO improvements",
      "Migration planning and implementation, where appropriate",
    ],
    closingLine:
      "A fit when improving an existing system makes more sense than starting from scratch.",
    cta: "Discuss a Rebuild",
    href: "/contact?plan=rebuild",
    icon: RefreshCw,
  },
  {
    id: "scale",
    tag: "SCALE",
    recommended: false,
    heading: "Keep moving forward.",
    intro:
      "For products and teams that need continued engineering support.",
    body: "Choose Scale when a product is already underway and needs further development, additional capabilities, or ongoing technical work.",
    bullets: [
      "New features and product iterations",
      "API integrations and backend development",
      "Technical improvements as requirements evolve",
      "Ongoing engineering support through agreed priorities and milestones",
    ],
    closingLine:
      "A fit for ongoing partnerships or clearly defined phases of work.",
    cta: "Discuss Scale",
    href: "/contact?plan=scale",
    icon: TrendingUp,
  },
];

const capabilities = [
  {
    title: "Custom web development",
    description:
      "Websites, landing pages, and web applications built around your business requirements, users, and intended functionality.",
    icon: Code2,
  },
  {
    title: "WordPress development",
    description:
      "WordPress websites, new builds, redevelopment, and improvements to existing WordPress sites.",
    icon: Globe,
  },
  {
    title: "Technical SEO and on-page SEO",
    description:
      "Technical and on-page improvements that help search engines discover, crawl, and understand your website. The appropriate work depends on your site's current structure, content, and technical condition.",
    icon: Search,
  },
  {
    title: "Software and SaaS engineering",
    description:
      "Application development, backend systems, product features, and engineering work for software products and SaaS platforms.",
    icon: Server,
  },
];

const faqs = [
  {
    question: "Who is Aformix a good fit for?",
    answer:
      "Founders, businesses, and product teams that need help building a website or software product, improving an existing system, or working with an engineering partner. Aformix takes on client work selectively and evaluates each engagement individually.",
  },
  {
    question: "How do I choose between Build, Rebuild, and Scale?",
    answer:
      "Build is for new work. Rebuild is for improving or modernizing something that already exists. Scale is for extending a product or providing continued engineering support. If your needs overlap, we can discuss the most appropriate starting point.",
  },
  {
    question: "Can Aformix help with WordPress and SEO?",
    answer:
      "Yes. WordPress development and SEO are available alongside custom web development and software engineering. SEO engagements focus on technical SEO and on-page SEO, with the scope determined by your website and requirements.",
  },
  {
    question: "Does Aformix only work on client projects?",
    answer:
      "No. Aformix builds its own software products and also takes on selected client engagements.",
  },
  {
    question: "Can we work together beyond a single project?",
    answer:
      "Yes. Engagements can be structured around defined projects and milestones or as ongoing engineering partnerships, depending on your needs and the agreed arrangement.",
  },
  {
    question: "What happens after I get in touch?",
    answer:
      "Share a brief description of your project, what you want to achieve, and any existing website or product. Aformix can review the context and discuss potential scope and next steps.",
  },
];

export default function ServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/services#webpage`,
    url: `${SITE_URL}/services`,
    name: "Web, WordPress & SaaS Engineering Engagements | Aformix",
    description:
      "Selected engineering engagements from Aformix: custom web, WordPress, technical SEO and SaaS development for founders and product teams.",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen pt-28 pb-20 md:pt-36 md:pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd),
        }}
      />
      <div className="max-w-7xl mx-auto px-6 space-y-24 md:space-y-32">
        {/* Section 1: Hero & Positioning */}
        <section aria-labelledby="services-hero-heading" className="max-w-3xl text-center sm:text-left">
          <span className="text-xs font-mono uppercase tracking-wider text-[var(--color-primary)]">
            Engineering Engagements
          </span>
          <h1
            id="services-hero-heading"
            className="text-3xl sm:text-5xl lg:text-6xl font-black text-[var(--color-text)] tracking-tight mt-3 mb-6"
          >
            Engineering engagements
          </h1>
          <p className="text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed mb-4">
            Selected engineering engagements from Aformix: Build, Rebuild, and Scale. Aformix&apos;s own products come first; engagements are taken selectively.
          </p>
          <p className="text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed mb-4">
            Aformix builds its own{" "}
            <Link
              href="/products"
              className="text-[var(--color-text)] underline underline-offset-4 decoration-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors"
            >
              software products
            </Link>{" "}
            and also takes on client work: custom web development, WordPress development, SEO, and software and SaaS engineering.
          </p>
          <p className="text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed">
            We work with founders, businesses, and product teams that need to build something new, improve an existing website or software product, or extend their engineering capacity. Engagements can take the form of defined projects with agreed milestones or ongoing engineering partnerships.
          </p>
        </section>

        {/* Section 2: Engagement Paths (Build, Rebuild, Scale) */}
        <section aria-labelledby="engagement-paths-heading">
          <div className="max-w-3xl mb-12 text-center sm:text-left">
            <h2
              id="engagement-paths-heading"
              className="text-2xl sm:text-4xl font-black text-[var(--color-text)] tracking-tight mb-4"
            >
              Engagement models
            </h2>
            <p className="text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed">
              Three ways to work together based on the stage and needs of your project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {engagementCards.map((path) => (
              <article
                key={path.id}
                className={`relative flex flex-col rounded-2xl border p-6 md:p-8 transition-all duration-300 ${
                  path.recommended
                    ? "border-[#009FA8] shadow-xl hover:shadow-2xl"
                    : "border-[var(--color-border)] hover:border-[var(--color-border-hover)] hover:shadow-lg"
                }`}
                style={{ backgroundColor: "var(--color-surface)" }}
              >
                {path.recommended && path.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
                    <span className="bg-[#009FA8] text-[#11134D] text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-full shadow-sm whitespace-nowrap">
                      {path.badge}
                    </span>
                  </div>
                )}

                <div className="mb-2 mt-1">
                  <span className="text-xs font-mono uppercase tracking-wider text-[var(--color-primary)] font-bold">
                    {path.tag}
                  </span>
                </div>

                <h3 className="text-2xl font-black tracking-tight text-[var(--color-text)] mb-2">
                  {path.heading}
                </h3>

                <p className="text-sm font-medium text-[var(--color-primary)] mb-3 leading-snug">
                  {path.intro}
                </p>

                <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-6">
                  {path.body}
                </p>

                <div className="border-t border-[var(--color-border)] mb-6" />

                <ul className="flex-grow space-y-3.5 mb-6">
                  {path.bullets.map((feature, idx) => (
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

                <p className="text-xs text-[var(--color-text-muted)] italic leading-relaxed mb-6 pt-4 border-t border-[var(--color-border)]/60">
                  {path.closingLine}
                </p>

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
        </section>

        {/* Section 3: Core Disciplines & Capabilities */}
        <section aria-labelledby="capabilities-heading">
          <div className="max-w-3xl mb-12 text-center sm:text-left">
            <h2
              id="capabilities-heading"
              className="text-2xl sm:text-4xl font-black text-[var(--color-text)] tracking-tight mb-4"
            >
              Core capabilities
            </h2>
            <p className="text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed">
              Engagements focus on four core capabilities where our engineering experience is deepest:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {capabilities.map((cap) => {
              const IconComp = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="rounded-2xl border border-[var(--color-border)] p-6 sm:p-8 transition-all duration-300 hover:border-[var(--color-border-hover)] hover:shadow-lg"
                  style={{ backgroundColor: "var(--color-surface)" }}
                >
                  <div className="w-12 h-12 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center mb-5 shrink-0">
                    <IconComp size={24} aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-[var(--color-text)] mb-3">
                    {cap.title}
                  </h3>
                  <p className="text-[var(--color-text-muted)] text-sm sm:text-base leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section: Built by Aformix (Proof Section) */}
        <section aria-labelledby="built-by-aformix-heading">
          <div className="max-w-3xl mb-12 text-center sm:text-left">
            <span className="text-xs font-mono uppercase tracking-wider text-[var(--color-primary)] font-bold">
              Proprietary Products
            </span>
            <h2
              id="built-by-aformix-heading"
              className="text-2xl sm:text-4xl font-black text-[var(--color-text)] tracking-tight mt-2 mb-4"
            >
              Built by Aformix
            </h2>
            <p className="text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed">
              Software products designed, engineered, and operated by our studio:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch mb-10">
            {/* Card 1: Aforden */}
            <article
              className="rounded-2xl border border-[var(--color-border)] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:border-[var(--color-border-hover)] hover:shadow-lg"
              style={{ backgroundColor: "var(--color-surface)" }}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-text)]">
                    {productsData.aforden.name}
                  </h3>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/25">
                    Private Beta
                  </span>
                </div>
                <p className="text-sm font-semibold text-[var(--color-primary)] mb-3 leading-snug">
                  Field service management software in private beta.
                </p>
                <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed mb-6">
                  {productsData.aforden.summary}
                </p>
              </div>
              <div>
                <Link
                  href="/products/aforden"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[var(--color-primary)] hover:underline"
                >
                  <span>View product</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </article>

            {/* Card 2: NYMBO */}
            <article
              className="rounded-2xl border border-[var(--color-border)] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:border-[var(--color-border-hover)] hover:shadow-lg"
              style={{ backgroundColor: "var(--color-surface)" }}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-text)]">
                    {productsData.nymbo.name}
                  </h3>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-[#009FA8] border border-[#009FA8]/25">
                    Private Beta
                  </span>
                </div>
                <p className="text-sm font-semibold text-[var(--color-primary)] mb-3 leading-snug">
                  Household app for Android in private beta.
                </p>
                <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed mb-6">
                  Household commitments app for Android in private beta. Bringing together recurring bills, renewals, important dates, and shared routines.
                </p>
              </div>
              <div>
                <Link
                  href="/nymbo"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[var(--color-primary)] hover:underline"
                >
                  <span>View product</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          </div>

          {/* From our engineering notes */}
          <div className="pt-8 border-t border-[var(--color-border)]">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--color-primary)] font-bold mb-4">
              From our engineering notes
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/blog/seo-strategy-saas"
                  className="text-sm sm:text-base font-semibold text-[var(--color-text)] hover:text-[var(--color-primary)] hover:underline transition-colors inline-flex items-center gap-2"
                >
                  <ArrowRight size={14} className="text-[var(--color-primary)] shrink-0" />
                  <span>SEO Strategy for Enterprise SaaS: Search Intent, Technical Foundations, and Conversion</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/saas-architecture-best-practices"
                  className="text-sm sm:text-base font-semibold text-[var(--color-text)] hover:text-[var(--color-primary)] hover:underline transition-colors inline-flex items-center gap-2"
                >
                  <ArrowRight size={14} className="text-[var(--color-primary)] shrink-0" />
                  <span>SaaS Architecture Best Practices: Patterns for Scalable Multi-Tenant Systems</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/react-native-mobile-development"
                  className="text-sm sm:text-base font-semibold text-[var(--color-text)] hover:text-[var(--color-primary)] hover:underline transition-colors inline-flex items-center gap-2"
                >
                  <ArrowRight size={14} className="text-[var(--color-primary)] shrink-0" />
                  <span>Cross-Platform Mobile Development with React Native: Architecture, Navigation, and Native Trade-offs</span>
                </Link>
              </li>
            </ul>
          </div>
        </section>

        {/* Section 4: Direct Answers (AEO FAQs) */}
        <section aria-labelledby="faqs-heading">
          <div className="max-w-3xl mb-12 text-center sm:text-left">
            <h2
              id="faqs-heading"
              className="text-2xl sm:text-4xl font-black text-[var(--color-text)] tracking-tight mb-4"
            >
              Frequently asked questions
            </h2>
            <p className="text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed">
              Direct answers to common questions about our engagements, capabilities, and fit:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[var(--color-border)] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:border-[var(--color-border-hover)]"
                style={{ backgroundColor: "var(--color-surface)" }}
              >
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[var(--color-text)] mb-3 leading-snug">
                    {faq.question}
                  </h3>
                  <p className="text-[var(--color-text-muted)] text-sm sm:text-base leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5: Final Contact CTA */}
        <section
          aria-labelledby="contact-cta-heading"
          className="rounded-3xl border border-[var(--color-border)] p-8 sm:p-12 lg:p-16 relative overflow-hidden text-center sm:text-left"
          style={{ backgroundColor: "var(--color-surface)" }}
        >
          <div className="max-w-3xl mb-8">
            <h2
              id="contact-cta-heading"
              className="text-2xl sm:text-4xl font-black text-[var(--color-text)] tracking-tight mb-4"
            >
              Tell us what you&apos;re building.
            </h2>
            <p className="text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed mb-4">
              Whether you&apos;re starting something new, improving an existing product, or looking for ongoing engineering support, start with the problem you need to solve.
            </p>
            <p className="text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed">
              Share your goals, relevant links, and the work you have in mind. We can discuss whether the engagement is a fit and what a sensible next step looks like.
            </p>
          </div>

          <div>
            <Link
              href="/contact"
              className="btn-pricing-rebuild text-center inline-flex items-center justify-center gap-2 py-3.5 px-8 rounded-xl font-semibold text-sm transition-all duration-300 shadow-md hover:shadow-xl"
            >
              <span>Discuss your project</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
