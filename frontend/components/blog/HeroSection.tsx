'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, BookOpen, Clock, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { BLOG_ARTICLES } from '@/constants/blogData';
import type { BlogArticle } from '@/constants/blogData';
import styles from './blog-hero.module.css';

interface HeroSectionProps {
  onExplore: () => void;
  onSubscribe: () => void;
  onArticleClick?: (article: BlogArticle) => void;
  articles?: BlogArticle[];
}

const HeroSection: React.FC<HeroSectionProps> = ({
  onExplore,
  onSubscribe,
  onArticleClick,
  articles,
}) => {
  const router = useRouter();
  const heroRef = useRef<HTMLElement>(null);
  const articleList = articles !== undefined ? articles : BLOG_ARTICLES;
  const featuredArticles = articleList.filter((article) => article.featured);
  const leadArticle = featuredArticles[0] || articleList[0];
  const sideArticles =
    featuredArticles.length > 1
      ? featuredArticles.slice(1, 3)
      : articleList.filter((a) => a.id !== leadArticle?.id).slice(0, 2);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.blog-hero-eyebrow',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 }
      )
        .fromTo(
          '.blog-hero-title',
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.4'
        )
        .fromTo(
          '.blog-hero-desc',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          '-=0.5'
        )
        .fromTo(
          '.blog-hero-cta',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.1 },
          '-=0.4'
        )
        .fromTo(
          '.blog-hero-plate',
          { y: 35, opacity: 0, scale: 0.98 },
          { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'power2.out' },
          '-=0.6'
        );
    },
    { scope: heroRef }
  );

  const handleLeadCardClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    if (onArticleClick) {
      onArticleClick(leadArticle);
    } else {
      router.push(`/blog/${leadArticle.slug}`);
    }
  };

  const handleMiniCardClick = (article: BlogArticle, e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    if (onArticleClick) {
      onArticleClick(article);
    } else {
      router.push(`/blog/${article.slug}`);
    }
  };

  return (
    <section
      ref={heroRef}
      id="blog-hero"
      className={styles.heroSection}
      aria-label="Blog Hero section"
    >
      {/* Subtle light architectural grid overlay matching homepage */}
      <div className={styles.pageGrid} aria-hidden="true" />

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN: EDITORIAL COPY & CTAS */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Eyebrow Badge */}
            <div className="blog-hero-eyebrow mb-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase bg-[#009FA8]/10 text-[#009FA8] border border-[#009FA8]/25">
                <span className="w-2 h-2 rounded-full bg-[#009FA8] animate-pulse" />
                INSIGHTS &amp; PERSPECTIVES
              </span>
            </div>

            {/* Editorial Headline */}
            <h1 className="blog-hero-title text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[var(--color-text)] leading-[1.08] mb-6 font-outfit">
              Insights, innovation, and digital product{' '}
              <span className="text-[#009FA8]">engineering</span>.
            </h1>

            {/* Supporting Copy */}
            <p className="blog-hero-desc text-[var(--color-text-muted)] text-base sm:text-lg lg:text-xl max-w-xl leading-relaxed mb-8">
              Engineering patterns, architectural blueprints, SaaS strategies,
              and firsthand lessons from building software products in the open.
            </p>

            {/* CTAs */}
            <div className="blog-hero-cta flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExplore}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-xs sm:text-sm tracking-widest uppercase bg-[#009FA8] text-[#11134D] hover:bg-[#008F9C] transition-all shadow-sm hover:shadow-md cursor-pointer"
              >
                <span>Explore Articles</span>
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                onClick={onSubscribe}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-xs sm:text-sm tracking-widest uppercase border-2 border-[var(--color-border)] hover:border-[#11134D] dark:hover:border-white text-[var(--color-text)] hover:text-[#009FA8] transition-all cursor-pointer bg-transparent"
              >
                <span>Newsletter</span>
                <BookOpen size={16} />
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: SIGNATURE EDITORIAL FOLIO PLATE */}
          <div className="lg:col-span-5 blog-hero-plate">
            <div className={styles.stagePlate}>
              {/* Architectural Grid Overlay on Stage Plate */}
              <div className={styles.stageGrid} aria-hidden="true" />

              {/* Stage Header Tab */}
              <div className={styles.stageHeader}>
                <span className="font-semibold text-[11px] tracking-wider text-[#A5A8C7]">
                  FIG.01 // EDITORIAL DISPATCH
                </span>
                <span className={styles.stageBadge}>CURATED</span>
              </div>

              {/* Plate Body */}
              <div className="p-5 sm:p-6 relative z-10 flex flex-col gap-4">
                {/* Lead Story Paper Card */}
                {leadArticle ? (
                  <div
                    onClick={handleLeadCardClick}
                    className={`${styles.leadArticlePaper} p-4 sm:p-5 cursor-pointer block group`}
                  >
                    <Link
                      href={`/blog/${leadArticle.slug}`}
                      onClick={() => {
                        if (onArticleClick) onArticleClick(leadArticle);
                      }}
                      className="block relative h-36 sm:h-40 w-full rounded-xl overflow-hidden mb-3.5 bg-[var(--color-surface-elevated)]"
                    >
                      <Image
                        src={leadArticle.image}
                        alt={leadArticle.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 420px"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                      <div className="absolute top-2.5 left-2.5 pointer-events-none">
                        <span className="px-2.5 py-1 bg-[#009FA8] text-[#11134D] text-[10px] font-extrabold uppercase tracking-wider rounded-md shadow-sm">
                          {leadArticle.category}
                        </span>
                      </div>
                      <div className="absolute bottom-2.5 right-2.5 pointer-events-none">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-black/60 backdrop-blur-md text-white text-[10px] font-medium rounded-md">
                          <Clock size={10} />
                          {leadArticle.readingTime}
                        </span>
                      </div>
                    </Link>

                    <h2 className="font-bold text-base sm:text-lg line-clamp-2 text-[#11134D] group-hover:text-[#009FA8] transition-colors leading-snug mb-2">
                      <Link
                        href={`/blog/${leadArticle.slug}`}
                        onClick={() => {
                          if (onArticleClick) onArticleClick(leadArticle);
                        }}
                      >
                        {leadArticle.title}
                      </Link>
                    </h2>

                    <div className="flex items-center justify-between text-xs text-[#535978] pt-2 border-t border-[rgba(17,19,77,0.08)]">
                      <span>By {leadArticle.author.name}</span>
                      <Link
                        href={`/blog/${leadArticle.slug}`}
                        onClick={() => {
                          if (onArticleClick) onArticleClick(leadArticle);
                        }}
                        className="inline-flex items-center gap-1 font-bold text-[#009FA8] group-hover:translate-x-0.5 transition-transform"
                      >
                        Read story <ArrowUpRight size={12} />
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="p-8 text-center rounded-xl bg-white/5 border border-white/10">
                    <p className="text-sm font-semibold text-[#F4F1EA] mb-1">
                      Articles Publishing Soon
                    </p>
                    <p className="text-xs text-[#A5A8C7]">
                      Stay tuned for upcoming engineering patterns and architectural blueprints.
                    </p>
                  </div>
                )}

                {/* Secondary Mini Dispatches */}
                {sideArticles.length > 0 && (
                  <div className="flex flex-col gap-2">
                    {sideArticles.map((article) => (
                      <div
                        key={article.id}
                        onClick={(e) => handleMiniCardClick(article, e)}
                        className={`${styles.miniCard} p-3 cursor-pointer flex items-center justify-between gap-3 group`}
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-bold text-[#009FA8] uppercase tracking-wider">
                              {article.category}
                            </span>
                            <span className="text-[10px] text-[#A5A8C7]">
                              • {article.readingTime}
                            </span>
                          </div>
                          <h3 className="text-xs sm:text-sm font-semibold text-[#F4F1EA] group-hover:text-[#009FA8] transition-colors truncate">
                            <Link
                              href={`/blog/${article.slug}`}
                              onClick={() => {
                                if (onArticleClick) onArticleClick(article);
                              }}
                            >
                              {article.title}
                            </Link>
                          </h3>
                        </div>
                        <Link
                          href={`/blog/${article.slug}`}
                          onClick={() => {
                            if (onArticleClick) onArticleClick(article);
                          }}
                          className="shrink-0"
                          aria-label={`Read ${article.title}`}
                        >
                          <ArrowUpRight
                            size={15}
                            className="text-[#A5A8C7] group-hover:text-[#009FA8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                          />
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

