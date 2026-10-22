'use client';

import React, { useMemo } from 'react';
import BlogCard from '@/components/blog/BlogCard';
import { BLOG_ARTICLES } from '@/constants/blogData';
import type { BlogArticle } from '@/constants/blogData';
import Divider from '@/components/Divider';

interface LatestArticlesProps {
  onArticleClick?: (article: BlogArticle) => void;
  searchQuery?: string;
  selectedCategory?: string | null;
  selectedTag?: string | null;
  articles?: BlogArticle[];
  queryError?: boolean;
}

export default function LatestArticles({
  onArticleClick,
  searchQuery = '',
  selectedCategory = null,
  selectedTag = null,
  articles,
  queryError = false,
}: LatestArticlesProps) {
  const articleList = articles !== undefined ? articles : BLOG_ARTICLES;

  const filteredArticles = useMemo(() => {
    return articleList.filter((article) => {
      const matchesSearch =
        searchQuery === '' ||
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.author.name.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === null || article.category === selectedCategory;

      const matchesTag =
        selectedTag === null || article.tags.includes(selectedTag);

      return matchesSearch && matchesCategory && matchesTag;
    });
  }, [articleList, searchQuery, selectedCategory, selectedTag]);

  return (
    <section className="reveal section-padding relative w-full overflow-hidden" aria-labelledby="latest-articles-heading">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header Matching Homepage Style */}
        <div className="section-header-reveal flex flex-col items-center mb-16 text-center">
          <span className="text-primary font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
            Latest Articles
          </span>
          <h2 className="heading-2 mb-6" id="latest-articles-heading">
            {selectedCategory || selectedTag || searchQuery
              ? `Results for ${selectedCategory || (selectedTag ? `#${selectedTag}` : `"${searchQuery}"`)}`
              : 'Discover Our Latest Insights'}
          </h2>
          <p className="text-[var(--color-text-muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
            {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* Empty / Error States */}
        {filteredArticles.length === 0 && (
          <div className="py-16 text-center rounded-3xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface)] max-w-2xl mx-auto p-8 shadow-sm">
            {queryError ? (
              <>
                <div className="text-4xl mb-4" aria-hidden="true">
                  ⚠️
                </div>
                <h3 className="text-xl font-bold mb-2 text-[var(--color-text)]">
                  Articles temporarily unavailable
                </h3>
                <p className="text-[var(--color-text-muted)] text-sm sm:text-base">
                  We are currently updating our article feed. Please check back shortly.
                </p>
              </>
            ) : articleList.length === 0 ? (
              <>
                <div className="text-4xl mb-4" aria-hidden="true">
                  ✍️
                </div>
                <h3 className="text-xl font-bold mb-2 text-[var(--color-text)]">
                  No published articles yet
                </h3>
                <p className="text-[var(--color-text-muted)] text-sm sm:text-base">
                  Our editorial team is preparing in-depth guides and system engineering articles. Check back soon!
                </p>
              </>
            ) : (
              <>
                <div className="text-4xl mb-4" aria-hidden="true">
                  🔍
                </div>
                <h3 className="text-xl font-bold mb-2 text-[var(--color-text)]">
                  No matching articles found
                </h3>
                <p className="text-[var(--color-text-muted)] text-sm sm:text-base">
                  Try adjusting your category, topic, or search query to find what you are looking for.
                </p>
              </>
            )}
          </div>
        )}

        {/* Articles Grid */}
        {filteredArticles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {filteredArticles.map((article) => (
              <div key={article.id} className="h-full">
                <BlogCard
                  article={article}
                  onArticleClick={onArticleClick}
                  variant="grid"
                />
              </div>
            ))}
          </div>
        )}

        {/* Load More Button */}
        {filteredArticles.length > 6 && (
          <div className="flex justify-center mt-16">
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-xs sm:text-sm tracking-widest uppercase bg-[#009FA8] text-[#11134D] hover:bg-[#008F9C] transition-all shadow-sm hover:shadow-md cursor-pointer"
            >
              Load More Articles
            </button>
          </div>
        )}
      </div>
      <Divider />
    </section>
  );
}
