'use client';

import React, { useState } from 'react';
import HeroSection from './HeroSection';
import FeaturedArticles from './FeaturedArticles';
import SearchFiltering from './SearchFiltering';
import LatestArticles from './LatestArticles';
import TrendingTopics from './TrendingTopics';
import NewsletterSection from './NewsletterSection';
import useReveal from '@/hooks/useReveal';
import { BLOG_ARTICLES } from '@/constants/blogData';
import type { BlogArticle } from '@/constants/blogData';

interface BlogClientProps {
  initialArticles?: BlogArticle[];
  queryError?: boolean;
}

export default function BlogClient({
  initialArticles,
  queryError = false,
}: BlogClientProps = {}) {
  const articles = initialArticles !== undefined ? initialArticles : BLOG_ARTICLES;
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
          articles={articles}
        />

        {/* Featured Articles */}
        <FeaturedArticles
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
      </main>
    </>
  );
}

