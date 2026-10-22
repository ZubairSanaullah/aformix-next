'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import { BLOG_CATEGORIES, TRENDING_TOPICS } from '@/constants/blogData';
import Divider from '@/components/Divider';

interface SearchFilteringProps {
  onCategoryChange: (category: string | null) => void;
  onTagChange: (tag: string | null) => void;
  onSearchChange: (query: string) => void;
  currentCategory: string | null;
  currentTag: string | null;
  searchQuery: string;
  categories?: string[];
  tags?: string[];
}

export default function SearchFiltering({
  onCategoryChange,
  onTagChange,
  onSearchChange,
  currentCategory,
  currentTag,
  searchQuery,
  categories,
  tags,
}: SearchFilteringProps) {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [showFilters, setShowFilters] = useState(true);

  const availableCategories =
    categories && categories.length > 0 ? categories : BLOG_CATEGORIES;
  const availableTags = tags && tags.length > 0 ? tags : TRENDING_TOPICS;

  return (
    <section className="reveal section-padding relative w-full" aria-label="Search and filter articles">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="rounded-2xl sm:rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-10 shadow-sm transition-all">
          {/* Search Bar */}
          <div className="mb-6 relative">
            <div
              className={`relative flex items-center transition-all duration-200 rounded-2xl border ${
                isSearchFocused
                  ? 'border-[#009FA8] ring-2 ring-[#009FA8]/20 bg-[var(--color-bg)]'
                  : 'border-[var(--color-border)] bg-[var(--color-bg)]/50'
              }`}
            >
              <div className="pl-5 sm:pl-6 py-4">
                <Search
                  size={20}
                  aria-hidden="true"
                  className={isSearchFocused ? 'text-[#009FA8]' : 'text-[var(--color-text-muted)]'}
                />
              </div>
              <input
                type="text"
                autoComplete="off"
                spellCheck={false}
                aria-label="Search blog articles"
                placeholder="Search articles by title, keyword, or author..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                className="w-full h-full py-4 px-4 bg-transparent outline-none text-base sm:text-lg font-medium placeholder-[var(--color-text-muted)]/60 text-[var(--color-text)]"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => onSearchChange('')}
                  className="p-2 mr-4 rounded-lg hover:bg-[var(--color-border)] text-[var(--color-text-muted)] cursor-pointer"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Search Suggestions Dropdown */}
            <AnimatePresence>
              {isSearchFocused && (
                <motion.div
                  className="absolute top-full left-0 right-0 mt-2 p-4 rounded-2xl shadow-xl border bg-[var(--color-surface)] border-[var(--color-border)] z-30"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                >
                  <div className="text-xs font-mono font-bold uppercase tracking-wider mb-2.5 text-[var(--color-text-muted)]">
                    Popular Searches
                  </div>
                  <div className="space-y-1">
                    {TRENDING_TOPICS.slice(0, 5).map((topic) => (
                      <button
                        type="button"
                        key={topic}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          onSearchChange(topic);
                          setIsSearchFocused(false);
                        }}
                        className="block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors hover:bg-[var(--color-surface-elevated)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] cursor-pointer"
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Filters Toggle Button */}
          <button
            type="button"
            aria-expanded={showFilters}
            id="blog-filters"
            onClick={() => setShowFilters((prev) => !prev)}
            className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-wider border border-[var(--color-border)] bg-[var(--color-surface-elevated)] hover:bg-[var(--color-border)] text-[var(--color-text)] transition-all cursor-pointer"
          >
            <SlidersHorizontal size={14} />
            <span>{showFilters ? 'Hide Filters' : 'Show Filters'}</span>
          </button>

          {/* Filters Panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                className="space-y-6 pt-2"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
              >
                {/* Categories */}
                <div>
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider mb-3 text-[var(--color-text-muted)]">
                    Categories
                  </h3>
                  <div className="flex flex-wrap gap-2 sm:gap-2.5">
                    {availableCategories.map((category) => {
                      const isSelected = currentCategory === category;
                      return (
                        <button
                          type="button"
                          key={category}
                          onClick={() =>
                            onCategoryChange(isSelected ? null : category)
                          }
                          className={`px-4 py-2 rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-200 border cursor-pointer ${
                            isSelected
                              ? 'bg-[#009FA8] text-[#11134D] border-[#009FA8] shadow-sm'
                              : 'bg-[var(--color-surface-elevated)] text-[var(--color-text-muted)] border-[var(--color-border)] hover:border-[#009FA8] hover:text-[var(--color-text)]'
                          }`}
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Topics */}
                <div>
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider mb-3 text-[var(--color-text-muted)]">
                    Topics
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {availableTags.map((topic) => {
                      const isSelected = currentTag === topic;
                      return (
                        <button
                          type="button"
                          key={topic}
                          onClick={() =>
                            onTagChange(isSelected ? null : topic)
                          }
                          className={`px-3 py-1.5 rounded-md font-mono text-xs transition-all duration-200 border cursor-pointer ${
                            isSelected
                              ? 'bg-[#11134D] text-[#F4F1EA] dark:bg-[#009FA8] dark:text-[#11134D] font-bold border-[#11134D] dark:border-[#009FA8] shadow-sm'
                              : 'bg-[var(--color-surface-elevated)] text-[var(--color-text-muted)] border-[var(--color-border)] hover:border-[#009FA8] hover:text-[var(--color-text)]'
                          }`}
                        >
                          #{topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Active Filters Display */}
                {(currentCategory || currentTag || searchQuery) && (
                  <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[var(--color-border)]">
                    <span className="text-xs font-mono font-bold uppercase text-[var(--color-text-muted)]">
                      Active:
                    </span>
                    {searchQuery && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#009FA8]/15 text-[#009FA8] border border-[#009FA8]/30">
                        Query: &quot;{searchQuery}&quot;
                        <button
                          aria-label="Remove search filter"
                          type="button"
                          onClick={() => onSearchChange('')}
                          className="hover:opacity-75 cursor-pointer ml-1"
                        >
                          ✕
                        </button>
                      </span>
                    )}
                    {currentCategory && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#009FA8]/15 text-[#009FA8] border border-[#009FA8]/30">
                        Category: {currentCategory}
                        <button
                          aria-label="Remove category filter"
                          type="button"
                          onClick={() => onCategoryChange(null)}
                          className="hover:opacity-75 cursor-pointer ml-1"
                        >
                          ✕
                        </button>
                      </span>
                    )}
                    {currentTag && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#11134D]/10 dark:bg-white/10 text-[var(--color-text)] border border-[var(--color-border)]">
                        Topic: #{currentTag}
                        <button
                          aria-label="Remove topic filter"
                          type="button"
                          onClick={() => onTagChange(null)}
                          className="hover:opacity-75 cursor-pointer ml-1"
                        >
                          ✕
                        </button>
                      </span>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <Divider />
    </section>
  );
}
