'use client';

import React, { useState } from 'react';
import {
  Star,
  MessageSquare,
  ShieldCheck,
  Edit3,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from 'lucide-react';
import { useProductReviews } from './useProductReviews';
import { trackEvent } from '@/lib/analytics';
import { trackPostHogEvent, POSTHOG_EVENTS } from '@/lib/analytics/events';
import WriteReviewModal from './WriteReviewModal';

interface PlayStoreReviewsSectionProps {
  productId?: string;
}

export default function PlayStoreReviewsSection({
  productId = 'nymbo',
}: PlayStoreReviewsSectionProps) {
  const { data, isLoading, page, setPage, refetch } = useProductReviews(productId);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);

  const totalReviews = data?.totalReviews ?? 0;
  const averageRating = data?.averageRating;
  const distribution = data?.distribution ?? { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  const reviews = data?.reviews ?? [];
  const pagination = data?.pagination;

  const handleOpenModal = () => {
    setIsModalOpen(true);
    try {
      trackEvent('cta_click', {
        cta_name: 'open_write_review_modal',
        product: productId,
      });
      trackPostHogEvent(POSTHOG_EVENTS.CTA_CLICKED, {
        cta_name: 'open_write_review_modal',
        location: `${productId}_reviews_section`,
        page: typeof window !== 'undefined' ? window.location.pathname : '/nymbo',
      });
    } catch {
      // Non-blocking telemetry
    }
  };

  return (
    <section className="w-full my-8" aria-labelledby="reviews-heading">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h2
            id="reviews-heading"
            className="text-base sm:text-lg md:text-xl font-bold text-[#171613] dark:text-[#F7F3E8] tracking-tight"
          >
            Ratings and reviews
          </h2>
          <p className="text-[11px] sm:text-xs text-[#171613]/60 dark:text-[#F7F3E8]/60 mt-0.5 leading-relaxed">
            Aformix website reviews. Independent of upcoming Google Play ratings.
          </p>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto">
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#3C5B4E] dark:text-[#9EC4AF]">
            <ShieldCheck size={14} />
            <span>Community Ratings</span>
          </div>

          <button
            type="button"
            onClick={handleOpenModal}
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full text-xs font-bold bg-[#4A2E4F]/10 hover:bg-[#4A2E4F]/20 dark:bg-[#4A2E4F]/30 dark:hover:bg-[#4A2E4F]/45 text-[#4A2E4F] dark:text-[#E8BDDF] border border-[#4A2E4F]/30 transition-colors cursor-pointer shrink-0"
            aria-label="Write a product review"
          >
            <Edit3 size={14} />
            <span>Write a review</span>
          </button>
        </div>
      </div>

      {/* Main Review Card */}
      <div className="p-4 sm:p-6 rounded-2xl border border-[#171613]/10 dark:border-[#F7F3E8]/12 bg-white/60 dark:bg-[#1A181F]/70 shadow-sm">
        {isLoading ? (
          <div className="flex items-center justify-center py-12 text-[#171613]/50 dark:text-[#F7F3E8]/50 gap-2">
            <Loader2 size={18} className="animate-spin text-[#009FA8]" />
            <span className="text-xs font-mono">Loading reviews...</span>
          </div>
        ) : totalReviews === 0 ? (
          /* Empty State (Pre-release) */
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            {/* Big Score Block */}
            <div className="flex flex-col items-center sm:items-start text-center sm:text-left shrink-0 sm:border-r sm:border-[#171613]/10 sm:dark:border-[#F7F3E8]/10 sm:pr-8">
              <div className="text-4xl sm:text-5xl font-black text-[#171613] dark:text-[#F7F3E8] tracking-tight">
                —
              </div>
              <div className="flex items-center gap-1 my-1.5 text-[#171613]/25 dark:text-white/20">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} />
                ))}
              </div>
              <span className="text-xs font-mono text-[#171613]/60 dark:text-[#F7F3E8]/60 font-bold">
                Not yet rated
              </span>
              <span className="text-[11px] font-mono text-[#171613]/40 dark:text-[#F7F3E8]/40">
                No public reviews yet
              </span>
            </div>

            {/* Pre-Release Notice */}
            <div className="flex-1 flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left pt-2 sm:pt-0">
              <div className="p-3 rounded-2xl bg-[#4A2E4F]/10 dark:bg-[#4A2E4F]/25 text-[#4A2E4F] dark:text-[#E8BDDF] shrink-0">
                <MessageSquare size={22} />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1.5">
                  <h3 className="text-sm sm:text-base font-bold text-[#171613] dark:text-[#F7F3E8]">
                    Be the first to review NYMBO
                  </h3>
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[#3C5B4E]/10 dark:bg-[#3C5B4E]/20 text-[#3C5B4E] dark:text-[#9EC4AF] border border-[#3C5B4E]/30 font-bold">
                    Pre-release
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#171613]/70 dark:text-[#F7F3E8]/70 leading-relaxed">
                  NYMBO is currently in active pre-release development ahead of the upcoming Android launch. Share your thoughts, domestic routine priorities, or early beta feedback to help shape the household experience.
                </p>
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={handleOpenModal}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#4A2E4F] dark:text-[#E8BDDF] hover:underline cursor-pointer"
                  >
                    <span>Submit the first community review &rarr;</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Populated State with Real Aggregate Ratings & Distribution */
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center gap-8 pb-6 border-b border-[#171613]/10 dark:border-[#F7F3E8]/10">
              {/* Average Rating Score */}
              <div className="flex flex-col items-center md:items-start text-center md:text-left shrink-0 md:pr-8 md:border-r md:border-[#171613]/10 md:dark:border-[#F7F3E8]/10">
                <div className="text-4xl sm:text-5xl font-black text-[#171613] dark:text-[#F7F3E8] tracking-tight">
                  {averageRating?.toFixed(1) ?? '—'}
                </div>
                <div className="flex items-center gap-1 my-1.5 text-amber-500">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      size={18}
                      className={
                        (averageRating ?? 0) >= s
                          ? 'fill-amber-500 text-amber-500'
                          : (averageRating ?? 0) >= s - 0.5
                          ? 'fill-amber-500/50 text-amber-500'
                          : 'text-[#171613]/25 dark:text-white/20'
                      }
                    />
                  ))}
                </div>
                <span className="text-xs font-mono font-bold text-[#171613]/80 dark:text-[#F7F3E8]/80">
                  {totalReviews} {totalReviews === 1 ? 'published review' : 'published reviews'}
                </span>
                <span className="text-[11px] font-mono text-[#171613]/50 dark:text-[#F7F3E8]/50 mt-0.5">
                  Website community feedback
                </span>
              </div>

              {/* Rating Distribution Bars */}
              <div className="flex-1 w-full max-w-md space-y-1.5">
                {[5, 4, 3, 2, 1].map((star) => {
                  const count = distribution[star] ?? 0;
                  const pct = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;
                  return (
                    <div key={star} className="flex items-center gap-3 text-xs font-mono">
                      <span className="w-4 text-right text-[#171613]/70 dark:text-[#F7F3E8]/70">
                        {star}
                      </span>
                      <Star size={12} className="text-amber-500 fill-amber-500 shrink-0" />
                      <div className="flex-1 h-2 rounded-full bg-[#171613]/10 dark:bg-white/10 overflow-hidden">
                        <div
                          className="h-full bg-amber-500 rounded-full transition-all duration-500"
                          style={{ width: `${pct}%` }}
                          role="progressbar"
                          aria-valuenow={pct}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        />
                      </div>
                      <span className="w-8 text-right text-[#171613]/50 dark:text-[#F7F3E8]/50 text-[11px]">
                        {count}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Reviews List */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[#171613] dark:text-[#F7F3E8] tracking-tight">
                Community Feedback ({totalReviews})
              </h3>

              <div className="divide-y divide-[#171613]/10 dark:divide-[#F7F3E8]/10 space-y-4">
                {reviews.map((rev) => (
                  <div key={rev.id} className="pt-4 first:pt-0">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#171613] dark:text-[#F7F3E8]">
                          {rev.authorName}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-[#171613]/50 dark:text-[#F7F3E8]/50">
                        {new Date(rev.createdAt).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 mb-2 text-amber-500">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          size={13}
                          className={
                            rev.rating >= s
                              ? 'fill-amber-500 text-amber-500'
                              : 'text-[#171613]/20 dark:text-white/20'
                          }
                        />
                      ))}
                    </div>

                    {rev.title && (
                      <h4 className="text-xs sm:text-sm font-bold text-[#171613] dark:text-[#F7F3E8] mb-1">
                        {rev.title}
                      </h4>
                    )}

                    <p className="text-xs sm:text-sm text-[#171613]/75 dark:text-[#F7F3E8]/75 leading-relaxed font-sans">
                      {rev.content}
                    </p>
                  </div>
                ))}
              </div>

              {/* Pagination Controls */}
              {pagination && pagination.totalPages > 1 && (
                <div className="flex items-center justify-between pt-4 border-t border-[#171613]/10 dark:border-[#F7F3E8]/10 text-xs font-mono">
                  <button
                    type="button"
                    onClick={() => setPage(Math.max(1, page - 1))}
                    disabled={page <= 1}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#171613]/10 dark:border-white/10 hover:bg-[#171613]/5 dark:hover:bg-white/5 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft size={14} />
                    <span>Previous</span>
                  </button>

                  <span className="text-[#171613]/60 dark:text-[#F7F3E8]/60">
                    Page {page} of {pagination.totalPages}
                  </span>

                  <button
                    type="button"
                    onClick={() => setPage(Math.min(pagination.totalPages, page + 1))}
                    disabled={page >= pagination.totalPages}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#171613]/10 dark:border-white/10 hover:bg-[#171613]/5 dark:hover:bg-white/5 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <span>Next</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ── WRITE A REVIEW POPUP MODAL (CENTERED WITH GSAP ANIMATIONS) ── */}
      <WriteReviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        productId={productId}
        productName="NYMBO"
        onSuccess={() => refetch()}
      />
    </section>
  );
}
