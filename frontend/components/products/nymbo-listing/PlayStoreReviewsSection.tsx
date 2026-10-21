'use client';

import React, { useState } from 'react';
import {
  Star,
  MessageSquare,
  ShieldCheck,
  Edit3,
  X,
  ChevronLeft,
  ChevronRight,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
import { toast } from 'sonner';
import { useProductReviews } from './useProductReviews';
import { trackEvent } from '@/lib/analytics';
import { trackPostHogEvent, POSTHOG_EVENTS } from '@/lib/analytics/events';

interface PlayStoreReviewsSectionProps {
  productId?: string;
}

export default function PlayStoreReviewsSection({
  productId = 'nymbo',
}: PlayStoreReviewsSectionProps) {
  const { data, isLoading, page, setPage, refetch } = useProductReviews(productId);

  // Modal & form states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<{
    content?: string;
    authorName?: string;
    general?: string;
  }>({});

  const totalReviews = data?.totalReviews ?? 0;
  const averageRating = data?.averageRating;
  const distribution = data?.distribution ?? { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  const reviews = data?.reviews ?? [];
  const pagination = data?.pagination;

  const handleOpenModal = () => {
    setFormErrors({});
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

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setFormErrors({});
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});

    // Client-side quick validation before sending to API
    const trimmedContent = content.trim();
    if (trimmedContent.length < 10) {
      setFormErrors((prev) => ({
        ...prev,
        content: 'Review must be at least 10 characters long.',
      }));
      return;
    }
    if (trimmedContent.length > 1000) {
      setFormErrors((prev) => ({
        ...prev,
        content: 'Review cannot exceed 1,000 characters.',
      }));
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await fetch(`/api/products/${encodeURIComponent(productId)}/reviews`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          rating,
          title: title.trim() || undefined,
          content: trimmedContent,
          authorName: authorName.trim() || undefined,
          productId,
        }),
      });

      const json = await res.json();

      if (!res.ok) {
        if (json.details?.content) {
          setFormErrors((prev) => ({ ...prev, content: json.details.content[0] }));
        } else if (json.details?.authorName) {
          setFormErrors((prev) => ({ ...prev, authorName: json.details.authorName[0] }));
        } else {
          setFormErrors((prev) => ({ ...prev, general: json.error || 'Submission failed' }));
        }
        toast.error(json.error || 'Failed to submit review');
        return;
      }

      toast.success(json.message || 'Review submitted successfully!');
      setTitle('');
      setContent('');
      setAuthorName('');
      setRating(5);
      setIsModalOpen(false);
      refetch();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Submission failed';
      setFormErrors({ general: msg });
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="w-full my-8" aria-labelledby="reviews-heading">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h2
            id="reviews-heading"
            className="text-lg sm:text-xl font-bold text-[#171613] dark:text-[#F7F3E8] tracking-tight"
          >
            Ratings and reviews
          </h2>
          <p className="text-xs text-[#171613]/60 dark:text-[#F7F3E8]/60 mt-0.5">
            Aformix website reviews. Independent of upcoming Google Play ratings.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-[#3C5B4E] dark:text-[#9EC4AF]">
            <ShieldCheck size={14} />
            <span>Community Ratings</span>
          </div>

          <button
            type="button"
            onClick={handleOpenModal}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold bg-[#4A2E4F]/10 hover:bg-[#4A2E4F]/20 dark:bg-[#4A2E4F]/30 dark:hover:bg-[#4A2E4F]/45 text-[#4A2E4F] dark:text-[#E8BDDF] border border-[#4A2E4F]/30 transition-colors cursor-pointer"
            aria-label="Write a product review"
          >
            <Edit3 size={14} />
            <span>Write a review</span>
          </button>
        </div>
      </div>

      {/* Main Review Card */}
      <div className="p-6 rounded-2xl border border-[#171613]/10 dark:border-[#F7F3E8]/12 bg-white/60 dark:bg-[#1A181F]/70 shadow-sm">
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

      {/* Review Submission Modal Dialog */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="write-review-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-fade-in"
          onClick={handleCloseModal}
        >
          <div
            className="relative max-w-lg w-full bg-[#FAF7F2] dark:bg-[#1A181F] text-[#171613] dark:text-[#F7F3E8] border border-[#171613]/15 dark:border-white/15 rounded-3xl p-6 sm:p-7 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#171613]/10 dark:border-white/10">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-[#3C5B4E] dark:text-[#9EC4AF]" />
                <h3 id="write-review-title" className="text-base sm:text-lg font-bold">
                  Write a Review for NYMBO
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCloseModal}
                className="p-1 rounded-lg text-[#171613]/60 hover:text-[#171613] dark:text-white/60 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                aria-label="Close review dialog"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmitReview} className="space-y-4">
              {formErrors.general && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-medium">
                  {formErrors.general}
                </div>
              )}

              {/* Star Rating Picker */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2 font-mono text-[#171613]/70 dark:text-[#F7F3E8]/70">
                  Rating <span className="text-rose-500">*</span>
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const isFilled = (hoverRating ?? rating) >= star;
                    return (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(null)}
                        className="p-1 text-amber-500 focus:outline-none focus:scale-110 transition-transform cursor-pointer"
                        aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
                      >
                        <Star
                          size={28}
                          className={isFilled ? 'fill-amber-500' : 'text-[#171613]/20 dark:text-white/20'}
                        />
                      </button>
                    );
                  })}
                  <span className="ml-2 text-xs font-mono font-bold text-[#171613]/70 dark:text-[#F7F3E8]/70">
                    {hoverRating ?? rating} of 5 stars
                  </span>
                </div>
              </div>

              {/* Review Title */}
              <div>
                <label
                  htmlFor="review-title"
                  className="block text-xs font-bold uppercase tracking-wider mb-1 font-mono text-[#171613]/70 dark:text-[#F7F3E8]/70"
                >
                  Headline / Title (Optional)
                </label>
                <input
                  id="review-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  maxLength={100}
                  placeholder="e.g. Great household harmony concept"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#171613]/15 dark:border-white/15 bg-white/70 dark:bg-black/30 text-xs sm:text-sm text-[#171613] dark:text-[#F7F3E8] focus:outline-none focus:ring-2 focus:ring-[#009FA8]/50"
                />
              </div>

              {/* Display Name */}
              <div>
                <label
                  htmlFor="review-author"
                  className="block text-xs font-bold uppercase tracking-wider mb-1 font-mono text-[#171613]/70 dark:text-[#F7F3E8]/70"
                >
                  Your Name (Optional for guests)
                </label>
                <input
                  id="review-author"
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  maxLength={50}
                  placeholder="e.g. Alex M."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#171613]/15 dark:border-white/15 bg-white/70 dark:bg-black/30 text-xs sm:text-sm text-[#171613] dark:text-[#F7F3E8] focus:outline-none focus:ring-2 focus:ring-[#009FA8]/50"
                />
                {formErrors.authorName && (
                  <p className="text-[11px] text-rose-500 mt-1">{formErrors.authorName}</p>
                )}
              </div>

              {/* Content Textarea */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label
                    htmlFor="review-content"
                    className="text-xs font-bold uppercase tracking-wider font-mono text-[#171613]/70 dark:text-[#F7F3E8]/70"
                  >
                    Your Review <span className="text-rose-500">*</span>
                  </label>
                  <span className="text-[11px] font-mono text-[#171613]/50 dark:text-[#F7F3E8]/50">
                    {content.length} / 1000
                  </span>
                </div>
                <textarea
                  id="review-content"
                  rows={4}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  minLength={10}
                  maxLength={1000}
                  required
                  placeholder="Share what features or domestic routines you are most looking forward to in NYMBO (min. 10 characters)..."
                  className={`w-full px-3.5 py-2.5 rounded-xl border ${
                    formErrors.content
                      ? 'border-rose-500 focus:ring-rose-500/50'
                      : 'border-[#171613]/15 dark:border-white/15 focus:ring-[#009FA8]/50'
                  } bg-white/70 dark:bg-black/30 text-xs sm:text-sm text-[#171613] dark:text-[#F7F3E8] focus:outline-none focus:ring-2 resize-none`}
                />
                {formErrors.content && (
                  <p className="text-[11px] text-rose-500 mt-1">{formErrors.content}</p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#171613]/10 dark:border-white/10">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  disabled={isSubmitting}
                  className="px-4 py-2 rounded-full text-xs font-bold text-[#171613]/70 dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold bg-[#3C5B4E] hover:bg-[#324b40] text-[#F7F3E8] shadow-md hover:shadow-lg transition-all disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <span>Submit Review</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
