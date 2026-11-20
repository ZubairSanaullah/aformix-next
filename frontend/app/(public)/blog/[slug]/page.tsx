import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Calendar, Tag as TagIcon } from "lucide-react";

import { generateSEO } from "@/lib/seo";
import { getPublishedBlogPostBySlug } from "@/lib/services/public-blog";
import { sanitizeBlogContent } from "@/lib/blog/sanitize";
import { getFeaturedImageAlt } from "@/lib/blog/featured-image-alt";
import ShareButton from "@/components/blog/ShareButton";
import { SITE_NAME, SITE_URL } from "@/constants/seo";

import "@/components/workspace/editor/EditorStyles.css";

export const dynamic = "force-dynamic";

interface ArticlePageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({
    params,
}: ArticlePageProps): Promise<Metadata> {
    const { slug } = await params;
    const article = await getPublishedBlogPostBySlug(slug);

    if (!article) {
        notFound();
    }

    const keywords = article.seoKeywords
        ? article.seoKeywords.split(",").map((k) => k.trim()).filter(Boolean)
        : article.tags?.map((t) => t.name) || [];

    return generateSEO({
        title: article.seoTitle || `${article.title} | ${SITE_NAME}`,
        description:
            article.seoDescription ||
            article.excerpt ||
            `Read ${article.title} on Aformix. Insights into software architecture, SaaS, and product engineering.`,
        path: `/blog/${article.slug}`,
        image: article.featuredImage || undefined,
        imageAlt: getFeaturedImageAlt(article.slug, article.title),
        noIndex: false,
        follow: true,
        keywords: [
            ...keywords,
            article.category?.name || "Software Engineering",
        ],
    });
}

export default async function BlogPostPage({ params }: ArticlePageProps) {
    const { slug } = await params;
    const article = await getPublishedBlogPostBySlug(slug);

    if (!article) {
        notFound();
    }

    const sanitizedContent = sanitizeBlogContent(article.content);
    const pubDate = article.publishedAt || article.createdAt;
    const formattedDate = new Intl.DateTimeFormat("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
    }).format(new Date(pubDate));

    const canonicalUrl = `${SITE_URL}/blog/${article.slug}`;

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: article.title,
        description: article.seoDescription || article.excerpt || "",
        image: article.featuredImage ? [article.featuredImage] : undefined,
        datePublished: new Date(pubDate).toISOString(),
        dateModified: new Date(article.updatedAt || pubDate).toISOString(),
        author: {
            "@type": "Person",
            name: article.author?.name || "Aformix",
            url: SITE_URL,
        },
        publisher: {
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
            logo: {
                "@type": "ImageObject",
                url: `${SITE_URL}/logo.png`,
            },
        },
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": canonicalUrl,
        },
        keywords: article.tags?.map((t) => t.name).join(", "),
        articleSection: article.category?.name || "Engineering",
    };

    return (
        <>
            {/* Structured Data (JSON-LD) */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            <div className="bg-[var(--color-bg)] text-[var(--color-text)] min-h-screen pt-24 sm:pt-28 pb-16 sm:pb-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-12">
                    {/* Back Link */}
                    <div className="mt-4 sm:mt-8 mb-6 sm:mb-8">
                        <Link
                            href="/blog"
                            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--color-text-muted)] hover:text-[#009FA8] transition-colors group"
                        >
                            <ArrowLeft
                                size={16}
                                className="group-hover:-translate-x-1 transition-transform"
                            />
                            <span>Back to all articles</span>
                        </Link>
                    </div>

                    {/* Article Header */}
                    <header className="mb-8 sm:mb-10">
                        {/* Meta Tags Bar */}
                        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-4 sm:mb-6">
                            {article.category && (
                                <span className="px-3 py-1 rounded-md font-bold text-[11px] sm:text-xs uppercase tracking-wider bg-[#009FA8] text-[#11134D] shadow-sm">
                                    {article.category.name}
                                </span>
                            )}
                            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--color-text)]">
                                <Clock size={14} className="text-[#009FA8]" />
                                {article.readingTime || 1} min read
                            </span>
                            <span className="text-[var(--color-border)] select-none">•</span>
                            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[var(--color-text-muted)]">
                                <Calendar size={14} className="text-[#009FA8]" />
                                {formattedDate}
                            </span>
                        </div>

                        {/* Title */}
                        <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold mb-4 sm:mb-6 leading-tight text-[var(--color-text)] font-outfit break-words">
                            {article.title}
                        </h1>

                        {/* Author & Share Bar */}
                        <div className="flex flex-wrap items-center justify-between gap-4 py-4 sm:py-5 border-y border-[var(--color-border)] my-5 sm:my-6">
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#009FA8]/20 border border-[#009FA8] flex items-center justify-center font-bold text-sm text-[var(--color-text)] shrink-0">
                                    {(article.author?.name || "Aformix").charAt(0)}
                                </div>
                                <div className="min-w-0">
                                    <div className="font-bold text-sm sm:text-base text-[var(--color-text)] truncate">
                                        {article.author?.name || "Aformix"}
                                    </div>
                                    <div className="text-[11px] sm:text-xs text-[var(--color-text-muted)] truncate">
                                        Product Studio Engineering &amp; Architecture
                                    </div>
                                </div>
                            </div>

                            <ShareButton
                                url={canonicalUrl}
                                title={article.title}
                            />
                        </div>

                        {/* Excerpt Lead */}
                        {article.excerpt && (
                            <p className="text-base sm:text-lg md:text-xl my-4 sm:my-6 leading-relaxed text-[var(--color-text-muted)] font-normal">
                                {article.excerpt}
                            </p>
                        )}
                    </header>

                    {/* Featured Image */}
                    {article.featuredImage && (
                        <div className="mb-8 sm:mb-12 rounded-xl sm:rounded-3xl overflow-hidden aspect-[16/9] w-full relative bg-[#0B0C38] dark:bg-[#07081A] border border-[var(--color-border)] shadow-md">
                            <Image
                                src={article.featuredImage}
                                alt={getFeaturedImageAlt(article.slug, article.title)}
                                fill
                                sizes="(max-width: 1024px) 100vw, 896px"
                                className="w-full h-full object-cover"
                                priority
                            />
                        </div>
                    )}


                    {/* Article Body Content */}
                    <article className="prose dark:prose-invert max-w-none clear-both overflow-hidden">
                        <div
                            className="tiptap blog-content leading-relaxed text-base sm:text-lg text-[var(--color-text)] space-y-6 break-words [overflow-wrap:anywhere]"
                            dangerouslySetInnerHTML={{ __html: sanitizedContent }}
                        />
                    </article>

                    {/* Work with Aformix CTA Block */}
                    <section
                        aria-labelledby="work-with-aformix-heading"
                        className="my-10 sm:my-14 rounded-2xl border border-[var(--color-border)] p-6 sm:p-8 bg-[var(--color-surface)] shadow-md text-left"
                    >
                        <span className="text-xs font-mono uppercase tracking-wider text-[var(--color-primary)] font-bold">
                            Engineering Engagements
                        </span>
                        <h2
                            id="work-with-aformix-heading"
                            className="text-xl sm:text-2xl font-black text-[var(--color-text)] tracking-tight mt-2 mb-3"
                        >
                            Work with Aformix
                        </h2>
                        <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed mb-6">
                            Aformix takes selected engineering engagements: Build, Rebuild, and Scale.
                        </p>
                        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                            <Link
                                href="/services"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider bg-[#009FA8] text-[#11134D] hover:bg-[#008F9C] transition-colors shadow-sm"
                            >
                                <span>See engagement models</span>
                                <ArrowRight size={14} />
                            </Link>
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider border border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)] transition-colors shadow-sm"
                            >
                                <span>Discuss your project</span>
                            </Link>
                        </div>
                    </section>

                    {/* Tags Footer */}
                    {article.tags && article.tags.length > 0 && (
                        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-[var(--color-border)]">
                            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-4">
                                <TagIcon size={14} />
                                <span>Tags</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {article.tags.map((tag) => (
                                    <span
                                        key={tag.id}
                                        className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-[var(--color-surface)] text-[var(--color-text-muted)] border border-[var(--color-border)]"
                                    >
                                        #{tag.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Navigation Footer */}
                    <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-4">
                        <Link
                            href="/blog"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider bg-[#009FA8] text-[#11134D] hover:bg-[#008F9C] transition-colors shadow-sm"
                        >
                            <ArrowLeft size={16} />
                            <span>More Articles</span>
                        </Link>

                        <ShareButton
                            url={canonicalUrl}
                            title={article.title}
                        />
                    </div>
                </div>
            </div>
        </>
    );
}
