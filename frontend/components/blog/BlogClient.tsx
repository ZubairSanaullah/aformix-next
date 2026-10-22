'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, Calendar, Share2 } from 'lucide-react';
import HeroSection from './HeroSection';
import FeaturedArticles from './FeaturedArticles';
import SearchFiltering from './SearchFiltering';
import LatestArticles from './LatestArticles';
import TrendingTopics from './TrendingTopics';
import NewsletterSection from './NewsletterSection';
import useReveal from '@/hooks/useReveal';
import { BLOG_ARTICLES } from '@/constants/blogData';
import type { BlogArticle } from '@/constants/blogData';
import Image from 'next/image';

interface BlogClientProps {
  initialArticles?: BlogArticle[];
  queryError?: boolean;
}

export default function BlogClient({
  initialArticles,
  queryError = false,
}: BlogClientProps = {}) {
  const articles = initialArticles !== undefined ? initialArticles : BLOG_ARTICLES;
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const dynamicCategories = React.useMemo(
    () => Array.from(new Set(articles.map((a) => a.category).filter(Boolean))),
    [articles]
  );
  const dynamicTags = React.useMemo(
    () => Array.from(new Set(articles.flatMap((a) => a.tags).filter(Boolean))),
    [articles]
  );

  useReveal();

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (selectedArticle) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedArticle]);

  const handleExplore = () => {
    const element = document.getElementById('search-section');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubscribe = () => {
    const element = document.getElementById('newsletter-section');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTopicClick = (topic: string) => {
    setSelectedTag(topic);
    const element = document.getElementById('search-section');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Scoped navigation readability override for blog page */}
      <style>{`
        body:has(#blog-hero) header nav .nav-link {
          color: #11134D !important;
        }
        body:has(#blog-hero) header nav a > p,
        body:has(#blog-hero) header nav p {
          color: #11134D !important;
        }
        body:has(#blog-hero) header nav .nav-link svg {
          color: #11134D !important;
          stroke: #11134D !important;
        }
        body:has(#blog-hero) header nav button:not(.nav-cta-ways-to-work) {
          color: #11134D !important;
          border-color: rgba(17, 19, 77, 0.20) !important;
        }
        body:has(#blog-hero) header nav button:not(.nav-cta-ways-to-work) svg {
          color: #11134D !important;
          stroke: #11134D !important;
        }
        body:has(#blog-hero) header nav .shadow-2xl {
          background-color: rgba(244, 241, 234, 0.92) !important;
          backdrop-filter: blur(20px) !important;
          border-color: rgba(17, 19, 77, 0.10) !important;
          box-shadow: 0 10px 30px -5px rgba(17, 19, 77, 0.08) !important;
        }
      `}</style>

      <main className="bg-[var(--color-bg)] text-[var(--color-text)] min-h-screen">
        {/* Hero Section */}
        <HeroSection
          onExplore={handleExplore}
          onSubscribe={handleSubscribe}
          onArticleClick={setSelectedArticle}
          articles={articles}
        />

        {/* Featured Articles */}
        <FeaturedArticles
          onArticleClick={setSelectedArticle}
          articles={articles}
        />

        {/* Search & Filtering */}
        <div id="search-section">
          <SearchFiltering
            onCategoryChange={setSelectedCategory}
            onTagChange={setSelectedTag}
            onSearchChange={setSearchQuery}
            currentCategory={selectedCategory}
            currentTag={selectedTag}
            searchQuery={searchQuery}
            categories={dynamicCategories}
            tags={dynamicTags}
          />
        </div>

        {/* Latest Articles */}
        <LatestArticles
          onArticleClick={setSelectedArticle}
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          selectedTag={selectedTag}
          articles={articles}
          queryError={queryError}
        />

        {/* Trending Topics */}
        <TrendingTopics onTopicClick={handleTopicClick} />

        {/* Newsletter Section */}
        <div id="newsletter-section">
          <NewsletterSection />
        </div>

        {/* Article Reader Modal */}
        <AnimatePresence>
          {selectedArticle && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArticle(null)}
            >
              {/* Backdrop */}
              <motion.div
                className="absolute inset-0 bg-[#0B0C38]/70 backdrop-blur-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />

              {/* Modal Container */}
              <motion.div
                className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl bg-[var(--color-surface)] border border-[var(--color-border)] z-10"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Floating Close Button */}
                <button
                  type="button"
                  aria-label="Close article modal"
                  onClick={() => setSelectedArticle(null)}
                  className="sticky top-6 right-6 z-20 float-right p-2.5 rounded-full transition-all bg-[var(--color-surface-elevated)] hover:bg-[var(--color-border)] text-[var(--color-text)] border border-[var(--color-border)] shadow-md cursor-pointer ml-auto mb-2"
                >
                  <X size={20} />
                </button>

                {/* Article Content */}
                <article className="p-6 sm:p-10 md:p-12 clear-both">
                  {/* Featured Cover Image */}
                  <div className="mb-8 rounded-2xl overflow-hidden h-64 sm:h-80 md:h-96 relative bg-slate-200">
                    <Image
                      src={selectedArticle.image}
                      alt={selectedArticle.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 850px"
                      className="w-full h-full object-cover"
                      priority
                    />
                  </div>

                  {/* Metadata */}
                  <div className="flex flex-wrap items-center gap-3 mb-6">
                    <span className="px-3.5 py-1.5 rounded-md font-bold text-xs uppercase tracking-wider bg-[#009FA8] text-[#11134D] shadow-sm">
                      {selectedArticle.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-[var(--color-text-muted)] font-medium">
                      <Clock size={13} />
                      {selectedArticle.readingTime} read
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-[var(--color-text-muted)] font-medium">
                      <Calendar size={13} />
                      {selectedArticle.publishDate}
                    </span>
                  </div>

                  {/* Article Title */}
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 leading-tight text-[var(--color-text)] font-outfit">
                    {selectedArticle.title}
                  </h1>

                  {/* Author Card */}
                  <div className="flex items-center gap-4 py-5 border-y border-[var(--color-border)] my-6">
                    <div className="w-12 h-12 rounded-full bg-[#009FA8]/20 border-2 border-[#009FA8] flex items-center justify-center font-bold text-sm text-[var(--color-text)]">
                      {selectedArticle.author.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-sm sm:text-base text-[var(--color-text)]">
                        {selectedArticle.author.name}
                      </div>
                      <div className="text-xs text-[var(--color-text-muted)]">
                        Product Studio Engineering &amp; Architecture
                      </div>
                    </div>
                  </div>

                  {/* Lead Summary */}
                  <p className="text-base sm:text-lg my-6 leading-relaxed text-[var(--color-text)] font-medium">
                    {selectedArticle.description}
                  </p>

                  {/* Article Body */}
                  <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
                    <p>{selectedArticle.content}</p>

                    <p>
                      This article explores key insights, architectural blueprints, and practical techniques to help you design, rebuild, and scale systems in {selectedArticle.category.toLowerCase()}. Whether you are starting with a greenfield product or optimizing existing enterprise systems, focusing on resilient foundations guarantees long-term maintainability.
                    </p>

                    <p>
                      Throughout our work at Aformix, we build software products and handle selected engineering engagements. By sharing our patterns openly, we aim to contribute tangible blueprints to the product engineering community.
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="mt-8 pt-6 border-t border-[var(--color-border)]">
                    <div className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-3">
                      Tags
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedArticle.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1.5 rounded-md text-xs font-mono font-medium bg-[var(--color-surface-elevated)] text-[var(--color-text-muted)] border border-[var(--color-border)]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Social Sharing */}
                  <div className="flex flex-wrap items-center gap-3 pt-6 mt-6 border-t border-[var(--color-border)] text-xs">
                    <span className="font-mono font-bold uppercase text-[var(--color-text-muted)] flex items-center gap-1.5">
                      <Share2 size={13} /> Share article:
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (typeof navigator !== 'undefined' && navigator.clipboard) {
                          navigator.clipboard.writeText(window.location.href);
                        }
                      }}
                      className="px-3.5 py-1.5 rounded-lg font-semibold bg-[var(--color-surface-elevated)] hover:bg-[var(--color-border)] text-[var(--color-text)] border border-[var(--color-border)] transition-colors cursor-pointer"
                    >
                      Copy Link
                    </button>
                  </div>
                </article>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </>
  );
}
