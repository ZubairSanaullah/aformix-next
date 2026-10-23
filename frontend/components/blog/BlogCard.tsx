'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Share2, Heart, BookmarkPlus, Clock, ArrowUpRight } from 'lucide-react';
import type { BlogArticle } from '@/constants/blogData';
import { getFeaturedImageAlt } from '@/lib/blog/featured-image-alt';

interface BlogCardProps {
  article: BlogArticle;
  onArticleClick?: (article: BlogArticle) => void;
  variant?: 'grid' | 'list';
}

export default function BlogCard({
  article,
  onArticleClick,
  variant = 'grid',
}: BlogCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsBookmarked(!isBookmarked);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.origin + '/blog/' + article.slug);
    }
  };

  const handleCardClick = () => {
    if (onArticleClick) {
      onArticleClick(article);
    }
  };

  if (variant === 'list') {
    return (
      <article
        onClick={handleCardClick}
        className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6 shadow-sm hover:shadow-xl hover:border-[#009FA8]/40 transition-all duration-300 hover:-translate-y-1 group cursor-pointer flex flex-col sm:flex-row gap-5"
      >
        {/* Thumbnail Image */}
        <Link
          href={`/blog/${article.slug}`}
          onClick={(e) => {
            if (onArticleClick) {
              e.preventDefault();
              onArticleClick(article);
            }
          }}
          className="relative w-full sm:w-48 h-44 sm:h-auto flex-shrink-0 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 block"
        >
          <Image
            src={article.image}
            alt={getFeaturedImageAlt(article.slug, article.title)}
            fill
            sizes="(max-width: 640px) 100vw, 200px"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute top-2.5 left-2.5">
            <span className="px-2.5 py-1 bg-[#009FA8] text-[#11134D] text-[10px] font-extrabold uppercase tracking-wider rounded-md shadow-sm">
              {article.category}
            </span>
          </div>
        </Link>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-[var(--color-text-muted)] mb-2">
              <span className="inline-flex items-center gap-1 font-medium">
                <Clock size={11} /> {article.readingTime} read
              </span>
              <span>{article.publishDate}</span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-[var(--color-text)] group-hover:text-primary transition-colors line-clamp-2 leading-snug mb-2">
              <Link
                href={`/blog/${article.slug}`}
                onClick={(e) => {
                  if (onArticleClick) {
                    e.preventDefault();
                    onArticleClick(article);
                  }
                }}
              >
                {article.title}
              </Link>
            </h3>

            <p className="text-xs sm:text-sm text-[var(--color-text-muted)] line-clamp-2 leading-relaxed mb-4">
              {article.description}
            </p>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[var(--color-border)]">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-[#009FA8]/20 text-[#009FA8] border border-[#009FA8]/40 flex items-center justify-center text-[10px] font-bold">
                {article.author.name.charAt(0)}
              </div>
              <span className="text-xs font-semibold text-[var(--color-text)]">
                {article.author.name}
              </span>
            </div>

            <Link
              href={`/blog/${article.slug}`}
              onClick={(e) => {
                if (onArticleClick) {
                  e.preventDefault();
                  onArticleClick(article);
                }
              }}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#009FA8] uppercase tracking-wider group-hover:translate-x-1 transition-transform"
            >
              Read <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  // Grid variant (Default)
  return (
    <article
      onClick={handleCardClick}
      className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm hover:shadow-xl hover:border-[#009FA8]/40 transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col group cursor-pointer h-full justify-between"
    >
      <div>
        {/* Cover Image */}
        <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
          <Link
            href={`/blog/${article.slug}`}
            onClick={(e) => {
              if (onArticleClick) {
                e.preventDefault();
                onArticleClick(article);
              }
            }}
            className="block w-full h-full"
          >
            <Image
              src={article.image}
              alt={getFeaturedImageAlt(article.slug, article.title)}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </Link>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent pointer-events-none" />

          {/* Badges on Cover */}
          <div className="absolute top-3 left-3 pointer-events-none">
            <span className="px-2.5 py-1 bg-[#009FA8] text-[#11134D] text-[10px] font-extrabold uppercase tracking-wider rounded-md shadow-sm">
              {article.category}
            </span>
          </div>
          <div className="absolute top-3 right-3 pointer-events-none">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-black/60 backdrop-blur-md text-white text-[10px] font-medium rounded-md">
              <Clock size={10} />
              {article.readingTime}
            </span>
          </div>

          {/* Action Overlay */}
          <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              type="button"
              aria-label="Like article"
              onClick={handleLike}
              className={`p-1.5 rounded-md backdrop-blur-md transition-all cursor-pointer ${
                isLiked
                  ? 'bg-red-500 text-white'
                  : 'bg-black/60 text-white hover:bg-black/80'
              }`}
            >
              <Heart size={14} fill={isLiked ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              aria-label="Bookmark article"
              onClick={handleBookmark}
              className={`p-1.5 rounded-md backdrop-blur-md transition-all cursor-pointer ${
                isBookmarked
                  ? 'bg-[#009FA8] text-[#11134D]'
                  : 'bg-black/60 text-white hover:bg-black/80'
              }`}
            >
              <BookmarkPlus size={14} fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              aria-label="Share article"
              onClick={handleShare}
              className="p-1.5 rounded-md backdrop-blur-md bg-black/60 text-white hover:bg-black/80 transition-all cursor-pointer"
            >
              <Share2 size={14} />
            </button>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5 sm:p-6">
          <h3 className="font-bold text-lg sm:text-xl text-[var(--color-text)] group-hover:text-primary transition-colors line-clamp-2 leading-snug mb-2.5">
            <Link
              href={`/blog/${article.slug}`}
              onClick={(e) => {
                if (onArticleClick) {
                  e.preventDefault();
                  onArticleClick(article);
                }
              }}
            >
              {article.title}
            </Link>
          </h3>

          <p className="text-xs sm:text-sm text-[var(--color-text-muted)] line-clamp-2 leading-relaxed mb-4">
            {article.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-2">
            {article.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-mono px-2 py-0.5 rounded bg-[var(--color-surface-elevated)] text-[var(--color-text-muted)]"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card Footer */}
      <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[var(--color-border)] flex items-center justify-between text-xs text-[var(--color-text-muted)]">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-[#009FA8]/20 text-[#009FA8] border border-[#009FA8]/40 flex items-center justify-center text-[10px] font-bold">
            {article.author.name.charAt(0)}
          </div>
          <div>
            <div className="font-semibold text-[var(--color-text)] leading-tight">
              {article.author.name}
            </div>
            <div className="text-[10px] text-[var(--color-text-muted)]">
              {article.publishDate}
            </div>
          </div>
        </div>

        <Link
          href={`/blog/${article.slug}`}
          onClick={(e) => {
            if (onArticleClick) {
              e.preventDefault();
              onArticleClick(article);
            }
          }}
          className="inline-flex items-center gap-1 font-bold text-[#009FA8] group-hover:translate-x-0.5 transition-transform text-xs"
        >
          Read <ArrowUpRight size={13} />
        </Link>
      </div>
    </article>
  );
}
