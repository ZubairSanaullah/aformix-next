import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  Code2,
  Globe,
  Search,
  Server,
  Layers,
  RefreshCw,
  TrendingUp,
  ShieldCheck,
  HelpCircle,
} from "lucide-react";
import Divider from "@/components/Divider";
import { generateSEO } from "@/lib/seo";
import { SITE_URL } from "@/constants/seo";
import "@/styles/products.css";

export const metadata: Metadata = generateSEO({
  title: "Engineering Engagements: Build, Rebuild, Scale | Aformix",
  description:
    "Selected engineering engagements from Aformix: Build, Rebuild, and Scale. Custom web development, WordPress development, technical SEO, and SaaS engineering.",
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
    name: "Engineering Engagements: Build, Rebuild, Scale | Aformix",
    description:
      "Selected engineering engagements from Aformix: Build, Rebuild, and Scale. Custom web development, WordPress development, technical SEO, and SaaS engineering.",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  return (
    <div className="min-h-screen pt-24 sm:pt-32 md:pt-36 pb-16 sm:pb-20 relative bg-[var(--color-bg)] text-[var(--color-text)] transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      {/* 01 — PAGE TITLE & OVERVIEW */}
      <section className="relative w-full overflow-hidden" aria-labelledby="services-hero-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24 relative">
          <div className="section-header-reveal flex flex-col items-center mb-10 sm:mb-12 md:mb-16 text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#009FA8] mb-3 sm:mb-4 px-3.5 py-1.5 rounded-full bg-[#009FA8]/10 border border-[#009FA8]/20">
              <span className="w-2 h-2 rounded-full bg-[#009FA8] animate-pulse" />
              <span>Engineering Engagements</span>
            </div>
            <h1 className="heading-2 mb-4 sm:mb-6" id="services-hero-heading">
              Engineering engagements
            </h1>
            <p className="text-[var(--color-text-muted)] text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed mb-4">
              Selected engineering engagements from Aformix: Build, Rebuild, and Scale. Aformix&apos;s own products come first; engagements are taken selectively.
            </p>
            <p className="text-[var(--color-text-muted)] text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed mb-4">
              Aformix builds its own{" "}
              <Link
                href="/products"
                className="text-[var(--color-text)] underline underline-offset-4 decoration-[#009FA8] hover:text-[#009FA8] transition-colors font-medium"
              >
                software products
              </Link>{" "}
              and also takes on client work: custom web development, WordPress development, SEO, and software and SaaS engineering.
            </p>
            <p className="text-[var(--color-text-muted)] text-xs sm:text-sm md:text-base max-w-2xl leading-relaxed">
              We work with founders, businesses, and product teams that need to build something new, improve an existing website or software product, or extend their engineering capacity. Engagements can take the form of defined projects with agreed milestones or ongoing engineering partnerships.
            </p>
          </div>
        </div>
        <Divider />
      </section>

      {/* 02 — ENGAGEMENT MODELS (BUILD, REBUILD, SCALE) */}
      <section className="py-8 sm:py-12 md:py-16 relative w-full overflow-hidden" aria-labelledby="engagement-paths-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24">
          <div className="section-header-reveal flex flex-col items-center mb-10 sm:mb-12 md:mb-16 text-center max-w-3xl mx-auto">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#009FA8] mb-2">
              Ways to Work Together
            </span>
            <h2 id="engagement-paths-heading" className="text-2xl sm:text-3xl md:text-4xl font-black text-[var(--color-text)] tracking-tight mb-4">
              Engagement models
            </h2>
            <p className="text-[var(--color-text-muted)] text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed">
              Three ways to work together based on the stage and needs of your project.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {engagementCards.map((path) => {
              const IconComponent = path.icon;
              return (
                <article
                  key={path.id}
                  className={`card-premium group relative flex flex-col justify-between border shadow-xl hover:shadow-2xl p-6 sm:p-7 md:p-8 rounded-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden ${
                    path.recommended
                      ? "border-[#009FA8]/50 ring-1 ring-[#009FA8]/30"
                      : "border-[var(--color-glass-border)]"
                  }`}
                >
                  {/* Signature Folio top subtle teal highlight */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#009FA8] to-transparent transition-opacity duration-300 pointer-events-none ${
                      path.recommended ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                    aria-hidden="true"
                  />

                  <div>
                    {/* Top bar: Icon, Tag, and Recommended badge */}
                    <div className="flex items-start justify-between gap-3 mb-5 sm:mb-6">
                      <div className="flex items-center gap-3.5 min-w-0 flex-1">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-md ring-1 ring-black/10 dark:ring-white/10 flex items-center justify-center bg-gradient-to-br from-[#009FA8]/15 to-transparent text-[#009FA8]">
                          <IconComponent size={24} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="text-[11px] font-mono tracking-wider uppercase text-[#009FA8] font-bold block truncate">
                            {path.tag}
                          </span>
                          <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] group-hover:text-[#009FA8] transition-colors tracking-tight">
                            {path.heading}
                          </h3>
                        </div>
                      </div>

                      {path.recommended && path.badge && (
                        <span className="text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider border shrink-0 bg-cyan-500/10 text-[#009FA8] dark:text-cyan-400 border-[#009FA8]/30 shadow-sm">
                          {path.badge}
                        </span>
                      )}
                    </div>

                    {/* Intro line */}
                    <p className="text-sm sm:text-base font-semibold text-[var(--color-text)] mb-2.5 sm:mb-3 leading-snug">
                      {path.intro}
                    </p>

                    {/* Summary Body */}
                    <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed mb-5 sm:mb-6">
                      {path.body}
                    </p>

                    {/* Key Capabilities / Focus Areas */}
                    <div className="pt-4 sm:pt-5 pb-5 sm:pb-6 border-t border-[var(--color-glass-border)]">
                      <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--color-text-muted)] font-bold mb-3">
                        Key Deliverables
                      </p>
                      <ul className="space-y-2 sm:space-y-2.5">
                        {path.bullets.map((feature, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed"
                          >
                            <CheckCircle2
                              size={15}
                              className="text-[#009FA8] shrink-0 mt-0.5"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Action Footer */}
                  <div className="pt-4 sm:pt-5 border-t border-[var(--color-glass-border)] flex flex-col gap-3">
                    <p className="text-xs text-[var(--color-text-muted)] italic leading-relaxed">
                      {path.closingLine}
                    </p>
                    <Link
                      href={path.href}
                      className={
                        path.recommended
                          ? "btn-product-primary w-full text-center flex items-center justify-center gap-2"
                          : "btn-product-secondary w-full text-center flex items-center justify-center gap-2"
                      }
                    >
                      <span>{path.cta}</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
        <Divider />
      </section>

      {/* 03 — CORE DISCIPLINES & CAPABILITIES */}
      <section className="py-8 sm:py-12 md:py-16 relative w-full overflow-hidden" aria-labelledby="capabilities-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24">
          <div className="section-header-reveal flex flex-col items-center mb-10 sm:mb-12 md:mb-16 text-center max-w-3xl mx-auto">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#009FA8] mb-2">
              Technical Depth
            </span>
            <h2 id="capabilities-heading" className="text-2xl sm:text-3xl md:text-4xl font-black text-[var(--color-text)] tracking-tight mb-4">
              Core capabilities
            </h2>
            <p className="text-[var(--color-text-muted)] text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed">
              Engagements focus on four core capabilities where our engineering experience is deepest:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            {capabilities.map((cap) => {
              const IconComp = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="card-premium group relative flex flex-col border border-[var(--color-glass-border)] shadow-lg hover:shadow-2xl p-6 sm:p-8 rounded-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                >
                  {/* Top gradient highlight on hover */}
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#009FA8] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#009FA8]/10 text-[#009FA8] flex items-center justify-center mb-5 shrink-0 ring-1 ring-[#009FA8]/20 group-hover:scale-105 transition-transform">
                    <IconComp size={24} aria-hidden="true" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] group-hover:text-[#009FA8] transition-colors mb-3 tracking-tight">
                    {cap.title}
                  </h3>
                  <p className="text-xs sm:text-sm md:text-base text-[var(--color-text-muted)] leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
        <Divider />
      </section>

      {/* 04 — DIRECT ANSWERS (AEO FAQS) */}
      <section className="py-8 sm:py-12 md:py-16 relative w-full overflow-hidden" aria-labelledby="faqs-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24">
          <div className="section-header-reveal flex flex-col items-center mb-10 sm:mb-12 md:mb-16 text-center max-w-3xl mx-auto">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#009FA8] mb-2">
              Clarity &amp; Fit
            </span>
            <h2 id="faqs-heading" className="text-2xl sm:text-3xl md:text-4xl font-black text-[var(--color-text)] tracking-tight mb-4">
              Frequently asked questions
            </h2>
            <p className="text-[var(--color-text-muted)] text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed">
              Direct answers to common questions about our engagements, capabilities, and fit:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="card-premium group relative border border-[var(--color-glass-border)] shadow-md hover:shadow-xl p-6 sm:p-7 md:p-8 rounded-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col justify-between"
              >
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#009FA8] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  aria-hidden="true"
                />
                <div>
                  <div className="flex items-start gap-3 mb-3">
                    <HelpCircle size={18} className="text-[#009FA8] shrink-0 mt-0.5" />
                    <h3 className="text-base sm:text-lg font-bold text-[var(--color-text)] group-hover:text-[#009FA8] transition-colors leading-snug">
                      {faq.question}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed pl-7">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <Divider />
      </section>

      {/* 05 — STUDIO STANDARD & FINAL CONTACT CTA */}
      <section className="py-6 sm:py-8 md:py-12 relative w-full overflow-hidden" aria-labelledby="contact-cta-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24">
          <div className="product-studio-plate flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div
              className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#009FA8] to-transparent opacity-90"
              aria-hidden="true"
            />
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#009FA8]">
                <ShieldCheck size={16} />
                <span>Engineering Partner</span>
              </div>
              <h2 id="contact-cta-heading" className="text-xl sm:text-2xl md:text-3xl font-black text-[#F4F1EA] tracking-tight">
                Tell us what you&apos;re building.
              </h2>
              <p className="text-xs sm:text-sm text-[#F4F1EA]/85 leading-relaxed">
                Whether you&apos;re starting something new, improving an existing product, or looking for ongoing engineering support, start with the problem you need to solve. Share your goals, relevant links, and the work you have in mind.
              </p>
            </div>
            <div className="shrink-0 pt-2 md:pt-0">
              <Link
                href="/contact"
                className="btn-product-primary inline-flex items-center gap-2 py-3.5 px-7 rounded-xl font-bold text-sm shadow-lg hover:shadow-xl transition-all"
              >
                <span>Discuss your project</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
