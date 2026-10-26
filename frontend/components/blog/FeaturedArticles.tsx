'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Clock, ArrowUpRight } from 'lucide-react';
import type { BlogArticle } from '@/constants/blogData';
import { BLOG_ARTICLES } from '@/constants/blogData';
import { getFeaturedImageAlt } from '@/lib/blog/featured-image-alt';
import Divider from '@/components/Divider';

interface FeaturedArticlesProps {
  onArticleClick?: (article: BlogArticle) => void;
  articles?: BlogArticle[];
}

const FeaturedArticles: React.FC<FeaturedArticlesProps> = ({
  onArticleClick,
  articles,
}) => {
  const router = useRouter();
  const articleList = articles !== undefined ? articles : BLOG_ARTICLES;
  const featured = articleList.filter((a) => a.featured);
  const featuredMain = featured[0] || articleList[0];
  const sideArticles =
    featured.length > 1
      ? featured.slice(1, 3)
      : articleList.filter((a) => a.id !== featuredMain?.id).slice(0, 2);

  if (!featuredMain) return null;

  const handleLeadCardClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    if (onArticleClick) {
      onArticleClick(featuredMain);
    } else {
      router.push(`/blog/${featuredMain.slug}`);
    }
  };

  const handleSideCardClick = (article: BlogArticle, e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    if (onArticleClick) {
      onArticleClick(article);
    } else {
      router.push(`/blog/${article.slug}`);
    }
  };

  return (
    <section className="reveal section-padding relative w-full overflow-hidden" aria-labelledby="featured-stories-heading">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header Matching Homepage Style */}
        <div className="section-header-reveal flex flex-col items-center mb-16 text-center">
          <span className="text-primary font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
            Featured Stories
          </span>
          <h2 className="heading-2 mb-6" id="featured-stories-heading">
            Magazine-Style Selection
          </h2>
          <p className="text-[var(--color-text-muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
            Our curated selection of in-depth articles on technology architecture, system engineering, and digital product strategy.
          </p>
        </div>

        {/* Featured Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Large Lead Featured Article (Left 7 Cols) */}
          <div className="lg:col-span-7 flex">
            <article
              onClick={handleLeadCardClick}
              className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-[var(--color-border)] shadow-xl hover:shadow-2xl transition-all duration-300 group cursor-pointer flex flex-col justify-end min-h-[480px] sm:min-h-[560px] blog-featured-card"
              data-theme-preserve-white
            >
              {/* Background Cover Image */}
              <Link
                href={`/blog/${featuredMain.slug}`}
                onClick={() => {
                  if (onArticleClick) onArticleClick(featuredMain);
                }}
                className="absolute inset-0 block"
              >
                <Image
                  src={featuredMain.image}
                  alt={featuredMain.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C38] via-[#0B0C38]/70 to-transparent" />
              </Link>

              {/* Content Overlay */}
              <div className="relative z-10 p-6 sm:p-10 flex flex-col h-full justify-between mt-32 pointer-events-none" data-theme-preserve-white>
                <div className="flex items-center justify-between gap-3">
                  <span className="px-3.5 py-1.5 bg-[#009FA8] text-[#11134D] text-xs font-black uppercase tracking-wider rounded-md shadow-md pointer-events-auto">
                    {featuredMain.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/15 backdrop-blur-md !text-white text-xs font-semibold rounded-md border border-white/20 pointer-events-auto" data-theme-preserve-white>
                    <Clock size={12} className="!text-white" />
                    <span className="!text-white font-semibold">{featuredMain.readingTime} read</span>
                  </span>
                </div>

                <div className="space-y-4 mt-auto pt-8">
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold !text-white leading-tight group-hover:text-[#009FA8] transition-colors pointer-events-auto">
                    <Link
                      href={`/blog/${featuredMain.slug}`}
                      onClick={() => {
                        if (onArticleClick) onArticleClick(featuredMain);
                      }}
                    >
                      {featuredMain.title}
                    </Link>
                  </h3>

                  <p className="!text-[#A5A8C7] text-sm sm:text-base line-clamp-2 leading-relaxed">
                    {featuredMain.description}
                  </p>

                  <div className="flex items-center justify-between pt-5 border-t border-white/15">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#009FA8]/20 border border-[#009FA8] flex items-center justify-center text-xs font-bold !text-white">
                        {featuredMain.author.name.charAt(0)}
                      </div>
                      <div className="text-xs">
                        <div className="!text-white font-bold">{featuredMain.author.name}</div>
                        <div className="!text-[#A5A8C7]">{featuredMain.publishDate}</div>
                      </div>
                    </div>

                    <Link
                      href={`/blog/${featuredMain.slug}`}
                      onClick={() => {
                        if (onArticleClick) onArticleClick(featuredMain);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#009FA8] uppercase tracking-wider group-hover:translate-x-1 transition-transform pointer-events-auto"
                    >
                      Read story <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </div>

          {/* Secondary Stacked Articles (Right 5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {sideArticles.map((article) => (
              <article
                key={article.id}
                onClick={(e) => handleSideCardClick(article, e)}
                className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6 shadow-sm hover:shadow-xl hover:border-[#009FA8]/40 transition-all duration-300 hover:-translate-y-1 group cursor-pointer flex flex-col justify-between flex-1"
              >
                <div>
                  <Link
                    href={`/blog/${article.slug}`}
                    onClick={() => {
                      if (onArticleClick) onArticleClick(article);
                    }}
                    className="block relative h-44 sm:h-48 w-full rounded-xl overflow-hidden mb-4 bg-[var(--color-surface-elevated)]"
                  >
                    <Image
                      src={article.image}
                      alt={getFeaturedImageAlt(article.slug, article.title)}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                    <div className="absolute top-3 left-3 pointer-events-none">
                      <span className="px-2.5 py-1 bg-[#009FA8] text-[#11134D] text-[10px] font-extrabold uppercase tracking-wider rounded-md shadow-sm">
                        {article.category}
                      </span>
                    </div>
                    <div className="absolute bottom-3 right-3 pointer-events-none" data-theme-preserve-white>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-black/60 backdrop-blur-md !text-white text-[10px] font-medium rounded-md" data-theme-preserve-white>
                        <Clock size={10} className="!text-white" />
                        <span className="!text-white">{article.readingTime}</span>
                      </span>
                    </div>
                  </Link>

                  <h3 className="font-bold text-lg sm:text-xl text-[var(--color-text)] group-hover:text-[#009FA8] transition-colors line-clamp-2 leading-snug mb-2">
                    <Link
                      href={`/blog/${article.slug}`}
                      onClick={() => {
                        if (onArticleClick) onArticleClick(article);
                      }}
                    >
                      {article.title}
                    </Link>
                  </h3>

                  <p className="text-xs sm:text-sm text-[var(--color-text-muted)] line-clamp-2 leading-relaxed mb-4">
                    {article.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">
                  <span>By {article.author.name}</span>
                  <Link
                    href={`/blog/${article.slug}`}
                    onClick={() => {
                      if (onArticleClick) onArticleClick(article);
                    }}
                    className="inline-flex items-center gap-1 font-bold text-[#009FA8] group-hover:translate-x-0.5 transition-transform"
                  >
                    Read story <ArrowUpRight size={13} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
      <Divider />
    </section>
  );
};

export default FeaturedArticles;

