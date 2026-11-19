'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Star,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
} from 'lucide-react';
import { toast } from 'sonner';
import gsap from 'gsap';
import { trackEvent } from '@/lib/analytics';
import { trackPostHogEvent, POSTHOG_EVENTS } from '@/lib/analytics/events';

interface WriteReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  productId?: string;
  productName?: string;
  onSuccess?: () => void;
}

const RATING_DESCRIPTIONS: Record<number, string> = {
  1: '1 of 5 stars · Needs major improvement',
  2: '2 of 5 stars · Below expectations',
  3: '3 of 5 stars · Average / Good concept',
  4: '4 of 5 stars · Great addition to household',
  5: '5 of 5 stars · Essential household harmony',
};

export default function WriteReviewModal({
  isOpen,
  onClose,
  productId = 'nymbo',
  productName = 'NYMBO',
  onSuccess,
}: WriteReviewModalProps) {
  const [mounted, setMounted] = useState(false);
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [title, setTitle] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState<{
    rating?: string;
    content?: string;
    authorName?: string;
    title?: string;
    general?: string;
  }>({});

  const backdropRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const checkIconRef = useRef<HTMLDivElement>(null);

  // Reset internal state
  const resetForm = useCallback(() => {
    setRating(5);
    setHoverRating(null);
    setTitle('');
    setAuthorName('');
    setContent('');
    setFormErrors({});
    setIsSubmitted(false);
    setIsSubmitting(false);
  }, []);

  // Set mounted
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    return () => setMounted(false);
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  // GSAP Entrance Animation when opened
  useEffect(() => {
    if (!isOpen || !modalRef.current || !backdropRef.current) return;

    // Kill any existing animations on these elements
    gsap.killTweensOf([backdropRef.current, modalRef.current]);

    // Animate backdrop fade in
    gsap.fromTo(
      backdropRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.35, ease: 'power2.out' }
    );

    // Animate modal pop-up: scale up with gentle elastic overshoot
    gsap.fromTo(
      modalRef.current,
      {
        opacity: 0,
        scale: 0.85,
        y: 40,
        rotateX: -10,
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        rotateX: 0,
        duration: 0.5,
        ease: 'back.out(1.4)',
        clearProps: 'transform',
      }
    );

    // Stagger in internal form items for crisp delight
    const formItems = modalRef.current.querySelectorAll('.review-stagger-item');
    if (formItems.length > 0) {
      gsap.fromTo(
        formItems,
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.05,
          delay: 0.15,
          ease: 'power2.out',
        }
      );
    }
  }, [isOpen]);

  // Animated close handler
  const handleAnimatedClose = useCallback(() => {
    if (!modalRef.current || !backdropRef.current) {
      resetForm();
      onClose();
      return;
    }

    gsap.killTweensOf([backdropRef.current, modalRef.current]);

    const tl = gsap.timeline({
      onComplete: () => {
        resetForm();
        onClose();
      },
    });

    tl.to(modalRef.current, {
      opacity: 0,
      scale: 0.9,
      y: 20,
      duration: 0.25,
      ease: 'power2.in',
    }).to(
      backdropRef.current,
      {
        opacity: 0,
        duration: 0.2,
        ease: 'power1.out',
      },
      '-=0.1'
    );
  }, [onClose, resetForm]);

  // Escape key listener for accessibility
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSubmitting) {
        handleAnimatedClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSubmitting, handleAnimatedClose]);

  // Form submission handler
  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});

    // Client-side validation
    const errors: typeof formErrors = {};
    const trimmedContent = content.trim();

    if (!trimmedContent) {
      errors.content = 'Review content is required.';
    } else if (trimmedContent.length < 10) {
      errors.content = `Review must be at least 10 characters (currently ${trimmedContent.length}).`;
    } else if (trimmedContent.length > 1000) {
      errors.content = `Review cannot exceed 1,000 characters (currently ${trimmedContent.length}).`;
    }

    if (title.trim().length > 100) {
      errors.title = 'Title cannot exceed 100 characters.';
    }

    if (authorName.trim().length > 50) {
      errors.authorName = 'Name cannot exceed 50 characters.';
    }

    if (rating < 1 || rating > 5) {
      errors.rating = 'Rating must be between 1 and 5 stars.';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);

    try {
      trackEvent('review_submit_attempt', {
        product: productId,
        rating,
      });

      trackPostHogEvent(POSTHOG_EVENTS.CTA_CLICKED, {
        cta_name: 'review_submit_attempt',
        location: `${productId}_review_modal`,
        page: typeof window !== 'undefined' ? window.location.pathname : '/nymbo',
      });

      const res = await fetch(`/api/products/${encodeURIComponent(productId)}/reviews`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          rating,
          title: title.trim() || undefined,
          authorName: authorName.trim() || undefined,
          content: trimmedContent,
        }),
      });

      const json = await res.json().catch(() => ({}));

      if (!res.ok) {
        const nextErrors: typeof formErrors = {};
        if (json.details?.content) nextErrors.content = json.details.content[0];
        if (json.details?.title) nextErrors.title = json.details.title[0];
        if (json.details?.authorName) nextErrors.authorName = json.details.authorName[0];
        if (json.details?.rating) nextErrors.rating = json.details.rating[0];
        nextErrors.general = json.error || 'Failed to submit review. Please try again.';
        setFormErrors(nextErrors);
        setIsSubmitting(false);
        return;
      }

      // Success
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Trigger GSAP Success Sequence
      requestAnimationFrame(() => {
        if (successRef.current && checkIconRef.current) {
          gsap.fromTo(
            successRef.current,
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.5)' }
          );

          gsap.fromTo(
            checkIconRef.current,
            { scale: 0, rotate: -45 },
            { scale: 1, rotate: 0, duration: 0.5, delay: 0.1, ease: 'elastic.out(1, 0.5)' }
          );
        }
      });

      toast.success(json.message || 'Review submitted for moderation!');

      try {
        trackEvent('review_submitted', {
          product: productId,
          rating,
        });
        trackPostHogEvent(POSTHOG_EVENTS.CTA_CLICKED, {
          cta_name: 'review_submitted',
          location: `${productId}_review_modal`,
          page: typeof window !== 'undefined' ? window.location.pathname : '/nymbo',
        });
      } catch {
        // Non-blocking telemetry
      }

      if (onSuccess) {
        onSuccess();
      }
    } catch (err: unknown) {
      setIsSubmitting(false);
      const msg = err instanceof Error ? err.message : 'Network error occurred while submitting review.';
      setFormErrors({ general: msg });
    }
  };

  if (!mounted || !isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="write-review-title"
      className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
    >
      {/* ── GSAP BACKDROP ── */}
      <div
        ref={backdropRef}
        onClick={handleAnimatedClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
        aria-hidden="true"
      />

      {/* ── GSAP POP-UP MENU CARD IN MIDDLE OF SCREEN ── */}
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-lg w-full bg-[#F7F3E8] text-[#171613] border border-[#171613]/15 rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-[0_24px_64px_rgba(23,22,19,0.3)] z-10 my-auto max-h-[90vh] overflow-y-auto font-sans"
      >
        {/* Brand Ambient Accent Top Bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#4A2E4F] via-[#3C5B4E] to-[#B5654A]" />

        {isSubmitted ? (
          /* ── SUCCESS STATE SCREEN ── */
          <div ref={successRef} className="py-6 sm:py-8 text-center flex flex-col items-center">
            <div
              ref={checkIconRef}
              className="w-16 h-16 rounded-2xl bg-[#3C5B4E]/15 text-[#3C5B4E] flex items-center justify-center mb-4 shadow-inner"
            >
              <CheckCircle2 size={36} />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#3C5B4E]/10 text-[#3C5B4E] border border-[#3C5B4E]/30 mb-3">
              <CheckCircle2 size={12} />
              <span>Submission Received</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-[#171613] tracking-tight mb-2">
              Thank You for Reviewing {productName}!
            </h3>

            <p className="text-xs sm:text-sm text-[#171613]/75 max-w-md mx-auto leading-relaxed mb-6">
              Your feedback has been submitted to the Aformix review queue. To preserve honest community standards, reviews appear publicly once verified by our moderation team.
            </p>

            <button
              type="button"
              onClick={handleAnimatedClose}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold bg-[#4A2E4F] hover:opacity-95 text-[#F7F3E8] shadow-md transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E]"
            >
              <span>Back to {productName}</span>
              <ArrowRight size={14} />
            </button>
          </div>
        ) : (
          /* ── REVIEW FORM ── */
          <>
            {/* Modal Header */}
            <div className="review-stagger-item flex items-center justify-between mb-5 pb-3.5 border-b border-[#171613]/10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#4A2E4F]/10 text-[#4A2E4F] flex items-center justify-center">
                  <Star size={18} className="fill-current text-amber-500" />
                </div>
                <div>
                  <h3 id="write-review-title" className="text-base sm:text-lg font-bold leading-tight">
                    Write a Review for {productName}
                  </h3>
                  <p className="text-[11px] text-[#171613]/70 font-mono">
                    Aformix Community Experience
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAnimatedClose}
                disabled={isSubmitting}
                className="p-1.5 rounded-xl text-[#171613]/60 hover:text-[#171613] hover:bg-black/5 transition-colors cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E]"
                aria-label="Close review dialog"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmitReview} className="space-y-4">
              {formErrors.general && (
                <div className="review-stagger-item p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-600 text-xs font-medium flex items-start gap-2">
                  <AlertCircle size={16} className="shrink-0 mt-0.5" />
                  <span>{formErrors.general}</span>
                </div>
              )}

              {/* Star Rating Picker */}
              <div className="review-stagger-item">
                <label className="block text-xs font-bold uppercase tracking-wider mb-2 font-mono text-[#171613]/70">
                  Rating <span className="text-rose-500">*</span>
                </label>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const isFilled = (hoverRating ?? rating) >= star;
                      return (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(null)}
                          className="p-1 text-amber-500 focus:outline-none focus:scale-110 hover:scale-120 active:scale-95 transition-transform duration-150 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#3C5B4E] rounded"
                          aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
                        >
                          <Star
                            size={28}
                            className={isFilled ? 'fill-amber-500 text-amber-500' : 'text-[#171613]/20'}
                          />
                        </button>
                      );
                    })}
                  </div>
                  <span className="text-xs font-mono font-bold text-[#171613]/70">
                    {RATING_DESCRIPTIONS[hoverRating ?? rating] || `${hoverRating ?? rating} of 5 stars`}
                  </span>
                </div>
                {formErrors.rating && (
                  <p className="text-[11px] text-rose-500 mt-1">{formErrors.rating}</p>
                )}
              </div>

              {/* Review Title */}
              <div className="review-stagger-item">
                <div className="flex items-center justify-between mb-1">
                  <label
                    htmlFor="review-title"
                    className="text-xs font-bold uppercase tracking-wider font-mono text-[#171613]/70"
                  >
                    Headline / Title (Optional)
                  </label>
                  {title.length > 0 && (
                    <span className="text-[10px] font-mono text-[#171613]/70">
                      {title.length} / 100
                    </span>
                  )}
                </div>
                <input
                  id="review-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  maxLength={100}
                  disabled={isSubmitting}
                  placeholder="e.g. Great household harmony concept"
                  className={`w-full px-3.5 py-2.5 rounded-xl border ${
                    formErrors.title
                      ? 'border-rose-500 focus:ring-rose-500/50'
                      : 'border-[#171613]/15 focus:ring-[#3C5B4E]/50'
                  } bg-white text-xs sm:text-sm text-[#171613] focus:outline-none focus:ring-2 disabled:opacity-50`}
                />
                {formErrors.title && (
                  <p className="text-[11px] text-rose-500 mt-1">{formErrors.title}</p>
                )}
              </div>

              {/* Display Name */}
              <div className="review-stagger-item">
                <div className="flex items-center justify-between mb-1">
                  <label
                    htmlFor="review-author"
                    className="text-xs font-bold uppercase tracking-wider font-mono text-[#171613]/70"
                  >
                    Your Name (Optional for guests)
                  </label>
                  {authorName.length > 0 && (
                    <span className="text-[10px] font-mono text-[#171613]/70">
                      {authorName.length} / 50
                    </span>
                  )}
                </div>
                <input
                  id="review-author"
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  maxLength={50}
                  disabled={isSubmitting}
                  placeholder="e.g. Alex M. (or leave blank to submit as Community Member)"
                  className={`w-full px-3.5 py-2.5 rounded-xl border ${
                    formErrors.authorName
                      ? 'border-rose-500 focus:ring-rose-500/50'
                      : 'border-[#171613]/15 focus:ring-[#3C5B4E]/50'
                  } bg-white text-xs sm:text-sm text-[#171613] focus:outline-none focus:ring-2 disabled:opacity-50`}
                />
                {formErrors.authorName && (
                  <p className="text-[11px] text-rose-500 mt-1">{formErrors.authorName}</p>
                )}
              </div>

              {/* Content Textarea */}
              <div className="review-stagger-item">
                <div className="flex items-center justify-between mb-1">
                  <label
                    htmlFor="review-content"
                    className="text-xs font-bold uppercase tracking-wider font-mono text-[#171613]/70"
                  >
                    Your Review <span className="text-rose-500">*</span>
                  </label>
                  <span
                    className={`text-[11px] font-mono ${
                      content.trim().length > 0 && content.trim().length < 10
                        ? 'text-amber-600 font-bold'
                        : 'text-[#171613]/70'
                    }`}
                  >
                    {content.length} / 1000
                    {content.trim().length > 0 && content.trim().length < 10 && (
                      <span className="ml-1 text-[10px]">({10 - content.trim().length} more needed)</span>
                    )}
                  </span>
                </div>
                <textarea
                  id="review-content"
                  rows={4}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  maxLength={1000}
                  disabled={isSubmitting}
                  placeholder="Share what features or domestic routines you are most looking forward to in NYMBO (min. 10 characters)..."
                  className={`w-full px-3.5 py-2.5 rounded-xl border ${
                    formErrors.content
                      ? 'border-rose-500 focus:ring-rose-500/50'
                      : 'border-[#171613]/15 focus:ring-[#3C5B4E]/50'
                  } bg-white text-xs sm:text-sm text-[#171613] focus:outline-none focus:ring-2 resize-none disabled:opacity-50`}
                />
                {formErrors.content && (
                  <p className="text-[11px] text-rose-500 mt-1">{formErrors.content}</p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="review-stagger-item flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5 sm:gap-3 pt-3.5 border-t border-[#171613]/10">
                <button
                  type="button"
                  onClick={handleAnimatedClose}
                  disabled={isSubmitting}
                  className="px-4 py-2.5 rounded-full text-xs font-bold text-[#171613]/75 hover:bg-[#171613]/5 transition-colors cursor-pointer disabled:opacity-50 text-center order-2 sm:order-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold bg-[#4A2E4F] hover:opacity-95 text-[#F7F3E8] shadow-sm transition-all disabled:opacity-50 cursor-pointer text-center order-1 sm:order-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E]"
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
          </>
        )}
      </div>
    </div>,
    document.body
  );
}
