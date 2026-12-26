import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, Clock, FileText, CalendarDays, CheckCircle2 } from "lucide-react";

import ResourceAnalytics from "@/components/resources/ResourceAnalytics";
import { getResourceBySlug, getRelatedResources, getAllResources } from "@/lib/resources";
import { generateSEO } from "@/lib/seo";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import DownloadButton from "@/components/resources/DownloadButton";
import ShareButtons from "@/components/resources/ShareButtons";
import StickySidebar from "@/components/resources/StickySidebar";
import RelatedResources from "@/components/resources/RelatedResources";
import ResourceInfoCard from "@/components/resources/ResourceInfoCard";
import PDFPreview from "@/components/resources/PDFPreview";
import DownloadCard from "@/components/resources/DownloadCard";
import ReadingProgress from "@/components/resources/ReadingProgress";
import SectionReveal from "@/components/resources/SectionReveal";
import MobileResourceBottomBar from "@/components/resources/MobileResourceBottomBar";
import NewsletterSection from "@/components/blog/NewsletterSection";

export const dynamicParams = false;

interface Params {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);

  if (!resource) {
    notFound();
  }

  return {
    ...generateSEO({
      title: resource.seoTitle ?? `${resource.title} | Aformix`,
      description: resource.seoDescription ?? resource.description,
      path: `/resources/${resource.slug}`,
      keywords: resource.keywords,
    }),
    robots: {
      index: true,
      follow: true,
    },
  };
}

export async function generateStaticParams() {
  return getAllResources().map((resource) => ({
    slug: resource.slug,
  }));
}

export default async function ResourcePage({ params }: Params) {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);

  if (!resource) {
    notFound();
  }

  const relatedResources = getRelatedResources(slug);
  const canonicalUrl = `https://www.aformix.com/resources/${resource.slug}`;

  const breadcrumbItems = [
    {
      label: "Home",
      href: "/",
      url: "https://www.aformix.com",
    },
    {
      label: "Resources",
      href: "/resources",
      url: "https://www.aformix.com/resources",
    },
    {
      label: resource.title,
      url: canonicalUrl,
    },
  ];

  return (
    <>
      <ResourceAnalytics
        title={resource.title}
        slug={resource.slug}
        category={resource.category}
      />

      <ReadingProgress />

      <div
        id="resource-detail-page"
        className="relative min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] pb-20 lg:pb-16 font-outfit overflow-hidden"
      >
        {/* Light page architectural grid */}
        <div className="resources-page-grid" aria-hidden="true" />

        {/* Structured Data Scripts */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: resource.title,
              description: resource.description,
              image: `https://www.aformix.com/resources/${resource.slug}/opengraph-image-yi3o28?ce8a384657fba6f2`,
              author: {
                "@id": "https://www.aformix.com/#organization",
              },
              publisher: {
                "@id": "https://www.aformix.com/#organization",
              },
              datePublished: resource.publishedAt,
              dateModified: resource.updatedAt,
              mainEntityOfPage: canonicalUrl,
              keywords: resource.keywords.join(", "),
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: breadcrumbItems.map((item, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: item.label,
                item: item.url,
              })),
            }),
          }}
        />

        {resource.faqs?.length ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: resource.faqs.map((faq) => ({
                  "@type": "Question",
                  name: faq.question,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: faq.answer,
                  },
                })),
              }),
            }}
          />
        ) : null}

        {/* Main Content Area */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 sm:pb-24 sm:pt-36 lg:px-8">
          <div className="mb-6">
            <Breadcrumbs items={breadcrumbItems} />
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.8fr_0.75fr] items-start">
            <div className="min-w-0">
              {/* PRIMARY COVER HERO & CONTENT CARD */}
              <section className="overflow-hidden rounded-2xl sm:rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-xl">
                {/* Hero Cover Banner with High-Contrast Overlay */}
                <div
                  className="relative min-h-[340px] sm:min-h-[400px] md:min-h-[440px] lg:aspect-[16/9] overflow-hidden flex flex-col justify-end bg-slate-950 resource-hero-banner resource-hero-content"
                  data-theme-preserve-white
                >
                  <Image
                    src={resource.coverImage}
                    alt={resource.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 70vw"
                    className="object-cover"
                  />

                  {/* Deep Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/65 to-slate-950/25 pointer-events-none" />

                  {/* Top Glowing Beam */}
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#009FA8] to-transparent opacity-90"
                    aria-hidden="true"
                  />

                  {/* Banner Content */}
                  <div className="relative z-10 p-5 sm:p-8 lg:p-10 !text-white" data-theme-preserve-white>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3">
                      <span className="resource-badge-teal">
                        {resource.category}
                      </span>
                      <span className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider bg-white/15 !text-white backdrop-blur rounded-md border border-white/20">
                        Free PDF Guide
                      </span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight !text-white tracking-tight drop-shadow-sm max-w-3xl">
                      {resource.title}
                    </h1>

                    <p className="mt-3 max-w-2xl text-xs sm:text-base lg:text-lg leading-relaxed !text-slate-100 font-normal">
                      {resource.description}
                    </p>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 sm:p-8 lg:p-10">
                  {/* Quick Mobile Download Bar */}
                  <div className="mb-6 flex flex-col gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4 lg:hidden shadow-sm">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold uppercase tracking-wider text-[var(--color-text)]">
                        Quick Download
                      </span>
                      <span className="font-extrabold text-[#009FA8]">
                        Free {resource.fileSize} PDF
                      </span>
                    </div>
                    <DownloadButton resource={resource} placement="quick" label="Download Free PDF" />
                  </div>

                  {/* Metadata Row */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-text-muted)] sm:gap-4 sm:text-sm font-medium pb-6 border-b border-[var(--color-border)]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={15} className="text-[#009FA8]" />
                      {resource.readingTime} min read
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1.5">
                      <FileText size={15} className="text-[#009FA8]" />
                      {resource.pages} pages
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays size={15} className="text-[#009FA8]" />
                      Updated {resource.updatedAt}
                    </span>
                  </div>

                  {/* Share Buttons Strip */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 sm:mt-8">
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-text)]">
                      Share This Resource:
                    </span>
                    <ShareButtons title={resource.title} url={canonicalUrl} />
                  </div>

                  {/* Editorial Sections */}
                  <div className="mt-8 sm:mt-10 space-y-6 sm:space-y-8">
                    {/* Overview */}
                    <SectionReveal delay={0}>
                      <div className="resource-detail-section">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#009FA8]">
                          EXECUTIVE SUMMARY
                        </span>
                        <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--color-text)] tracking-tight mt-1 mb-3">
                          Overview
                        </h2>
                        <p className="text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
                          {resource.overview}
                        </p>
                      </div>
                    </SectionReveal>

                    {/* Technical Specifications */}
                    <SectionReveal delay={100}>
                      <ResourceInfoCard resource={resource} />
                    </SectionReveal>

                    {/* Who this is for */}
                    <SectionReveal delay={200}>
                      <div className="resource-detail-section">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#009FA8]">
                          TARGET RECIPIENTS
                        </span>
                        <h3 className="text-lg sm:text-xl font-extrabold text-[var(--color-text)] tracking-tight mt-1 mb-4">
                          Who this is for
                        </h3>
                        <ul className="grid gap-2.5 sm:grid-cols-2 text-xs sm:text-sm text-[var(--color-text)] font-semibold">
                          {resource.audience.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2.5 p-3 rounded-xl bg-[var(--color-surface-elevated)]/60 border border-[var(--color-border)]"
                            >
                              <span className="h-2 w-2 shrink-0 rounded-full bg-[#009FA8]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </SectionReveal>

                    {/* Visual Preview */}
                    <SectionReveal delay={300}>
                      <PDFPreview resource={resource} />
                    </SectionReveal>

                    {/* What you'll learn */}
                    <section className="resource-detail-section">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#009FA8]">
                        CORE CURRICULUM
                      </span>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--color-text)] tracking-tight mt-1 mb-4">
                        What you’ll learn
                      </h2>
                      <ul className="grid gap-3 sm:grid-cols-2">
                        {resource.learnings.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]/60 p-3.5 text-xs sm:text-sm leading-relaxed text-[var(--color-text)] transition-colors hover:border-[#009FA8]/40"
                          >
                            <CheckCircle2
                              size={16}
                              className="text-[#009FA8] shrink-0 mt-0.5"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    {/* Why this resource exists + Download Card */}
                    <section className="grid gap-6 sm:gap-8 lg:grid-cols-2 items-stretch">
                      <div className="resource-detail-section flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-[#009FA8]">
                            CONTEXT &amp; RATIONALE
                          </span>
                          <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--color-text)] tracking-tight mt-1 mb-3">
                            Why this resource exists
                          </h2>
                          <p className="text-xs sm:text-sm leading-relaxed text-[var(--color-text-muted)]">
                            {resource.whyItExists}
                          </p>
                        </div>

                        <div className="pt-6 mt-6 border-t border-[var(--color-border)] flex items-center gap-2 text-xs font-bold text-[#009FA8]">
                          <span className="w-2 h-2 rounded-full bg-[#009FA8] animate-pulse" />
                          <span>Built for real engineering &amp; operational teams</span>
                        </div>
                      </div>

                      <DownloadCard resource={resource} />
                    </section>

                    {/* Frequently Asked Questions */}
                    {resource.faqs?.length ? (
                      <section className="resource-detail-section">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#009FA8]">
                          CLARIFICATIONS
                        </span>
                        <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--color-text)] tracking-tight mt-1 mb-4">
                          Frequently asked questions
                        </h2>
                        <div className="space-y-3 sm:space-y-4">
                          {resource.faqs.map((item) => (
                            <div
                              key={item.question}
                              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]/60 p-4 sm:p-5"
                            >
                              <h3 className="text-sm sm:text-base font-extrabold text-[var(--color-text)]">
                                {item.question}
                              </h3>
                              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--color-text-muted)]">
                                {item.answer}
                              </p>
                            </div>
                          ))}
                        </div>
                      </section>
                    ) : null}

                    {/* Related Links (optional per-resource) */}
                    {resource.relatedLinks?.length ? (
                      <section className="resource-detail-section">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#009FA8]">
                          RELATED LINKS
                        </span>
                        <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--color-text)] tracking-tight mt-1 mb-4">
                          Go further
                        </h2>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {resource.relatedLinks.map((link) => (
                            <Link
                              key={link.href}
                              href={link.href}
                              className="group flex flex-col justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]/60 p-4 sm:p-5 transition-colors hover:border-[#009FA8]/50"
                            >
                              <div>
                                <div className="flex items-start justify-between gap-2">
                                  <h3 className="text-sm sm:text-base font-extrabold text-[var(--color-text)] group-hover:text-[#009FA8] transition-colors">
                                    {link.label}
                                  </h3>
                                  <ArrowRight
                                    size={16}
                                    className="text-[#009FA8] shrink-0 mt-0.5 transition-transform group-hover:translate-x-0.5"
                                  />
                                </div>
                                {link.description ? (
                                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--color-text-muted)]">
                                    {link.description}
                                  </p>
                                ) : null}
                              </div>
                            </Link>
                          ))}
                        </div>
                      </section>
                    ) : null}

                    {/* Optional Newsletter Signup for SaaS Checklists & MVP Scope Worksheet */}
                    {resource.slug === "saas-security-checklist" ||
                    resource.slug === "saas-mvp-scope-worksheet" ||
                    resource.slug === "saas-tenant-isolation-checklist" ? (
                      <NewsletterSection
                        eyebrow="OPTIONAL UPDATES"
                        heading="Get new SaaS checklists by email"
                        description="Signing up is optional — the checklist above is completely free to download. Subscribe to get new SaaS security and launch checklists by email, with one-click unsubscribe."
                        buttonLabel="Subscribe"
                        showBenefits={false}
                        compact
                      />
                    ) : null}

                    {/* Related Resources */}
                    <RelatedResources resources={relatedResources} />

                    {/* BOTTOM FOLIO STUDIO PLATE CTA */}
                    <section className="resource-cta-plate mt-12 sm:mt-16 text-center">
                      <div className="resource-stage-grid" aria-hidden="true" />
                      <div
                        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#009FA8] to-transparent opacity-90"
                        aria-hidden="true"
                      />
                      <div className="relative z-10 max-w-2xl mx-auto">
                        <span className="font-mono text-xs font-bold tracking-widest uppercase text-[#009FA8] mb-3 inline-block">
                          ENGINEERING ENGAGEMENTS
                        </span>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#F4F1EA] tracking-tight mb-4 font-outfit">
                          Need help implementing these systems?
                        </h2>
                        <p className="text-xs sm:text-sm text-[#A5A8C7] leading-relaxed mb-8">
                          Aformix builds software products and systems, and takes selected engineering engagements: Build, Rebuild, and Scale.
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                          <Link
                            href="/contact"
                            className="btn-resource-primary"
                          >
                            <span>Questions about this guide?</span>
                            <ArrowRight size={15} />
                          </Link>
                          <Link
                            href="/products"
                            className="btn-resource-secondary"
                          >
                            <span>See Our Products</span>
                          </Link>
                        </div>
                      </div>
                    </section>
                  </div>
                </div>
              </section>
            </div>

            {/* Desktop Sticky Sidebar */}
            <div className="hidden lg:block">
              <StickySidebar resource={resource} url={canonicalUrl} />
            </div>
          </div>
        </div>

        {/* Mobile Floating Bottom Action Bar */}
        <MobileResourceBottomBar resource={resource} url={canonicalUrl} />
      </div>
    </>
  );
}
