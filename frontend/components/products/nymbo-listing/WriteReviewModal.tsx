'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import {
  Star,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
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
  // Client-side hydration guard for createPortal
  const [mounted, setMounted] = useState(false);

  // DOM element references for GSAP animations
  const backdropRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const checkIconRef = useRef<HTMLDivElement>(null);

  // Form field states
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  // Field validation errors
  const [formErrors, setFormErrors] = useState<{
    content?: string;
    authorName?: string;
    title?: string;
    rating?: string;
    general?: string;
  }>({});

  useEffect(() => {
    setMounted(true);
  }, []);

  // Reset form to clean initial state
  const resetForm = useCallback(() => {
    setRating(5);
    setHoverRating(null);
    setTitle('');
    setContent('');
    setAuthorName('');
    setFormErrors({});
    setIsSubmitted(false);
    setIsSubmitting(false);
  }, []);

  // Smooth GSAP Close Animation handler
  const handleAnimatedClose = useCallback(() => {
    if (isClosing) return;
    setIsClosing(true);

    const tl = gsap.timeline({
      onComplete: () => {
        setIsClosing(false);
        onClose();
        resetForm();
      },
    });

    if (modalRef.current) {
      tl.to(
        modalRef.current,
        {
          scale: 0.9,
          y: 20,
          opacity: 0,
          duration: 0.22,
          ease: 'power2.in',
        },
        0
      );
    }

    if (backdropRef.current) {
      tl.to(
        backdropRef.current,
        {
          opacity: 0,
          duration: 0.22,
          ease: 'power2.in',
        },
        0
      );
    }
  }, [isClosing, onClose, resetForm]);

  // Handle ESC key to smoothly close modal
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleAnimatedClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleAnimatedClose]);

  // Lock body scroll and trigger GSAP entrance animation when modal opens
  useEffect(() => {
    if (!isOpen || !mounted) return;

    // Body scroll lock
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Reset closing state
    setIsClosing(false);

    // GSAP entrance animation sequence
    const ctx = gsap.context(() => {
      if (backdropRef.current && modalRef.current) {
        gsap.set(backdropRef.current, { opacity: 0 });
        gsap.set(modalRef.current, { scale: 0.85, y: 35, opacity: 0 });

        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.to(backdropRef.current, {
          opacity: 1,
          duration: 0.32,
          ease: 'power2.out',
        }).to(
          modalRef.current,
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.45,
            ease: 'back.out(1.35)',
          },
          '-=0.15'
        );

        // Stagger inner form items for rich polish
        const formItems = modalRef.current.querySelectorAll('.review-stagger-item');
        if (formItems.length > 0) {
          tl.fromTo(
            formItems,
            { y: 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.04,
              duration: 0.32,
              ease: 'power2.out',
            },
            '-=0.25'
          );
        }
      }
    });

    return () => {
      document.body.style.overflow = originalOverflow;
      ctx.revert();
    };
  }, [isOpen, mounted]);

  // GSAP animation when submission is successful
  useEffect(() => {
    if (!isSubmitted || !mounted) return;

    const ctx = gsap.context(() => {
      if (successRef.current) {
        gsap.fromTo(
          successRef.current,
          { scale: 0.85, opacity: 0, y: 15 },
          { scale: 1, opacity: 1, y: 0, duration: 0.42, ease: 'back.out(1.3)' }
        );
      }
      if (checkIconRef.current) {
        gsap.fromTo(
          checkIconRef.current,
          { scale: 0, rotate: -60 },
          { scale: 1, rotate: 0, duration: 0.55, ease: 'elastic.out(1, 0.45)', delay: 0.1 }
        );
      }
    });

    return () => ctx.revert();
  }, [isSubmitted, mounted]);

  // Form Submission
  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});

    const trimmedContent = content.trim();
    const trimmedTitle = title.trim();
    const trimmedAuthor = authorName.trim();

    // Client-side comprehensive validations
    const errors: typeof formErrors = {};

    if (!trimmedContent) {
      errors.content = 'Review content is required.';
    } else if (trimmedContent.length < 10) {
      errors.content = `Review must be at least 10 characters (currently ${trimmedContent.length}).`;
    } else if (trimmedContent.length > 1000) {
      errors.content = `Review cannot exceed 1,000 characters (currently ${trimmedContent.length}).`;
    }

    if (trimmedAuthor.length > 0 && trimmedAuthor.length < 2) {
      errors.authorName = 'Name must be at least 2 characters if provided.';
    } else if (trimmedAuthor.length > 50) {
      errors.authorName = 'Name cannot exceed 50 characters.';
    }

    if (trimmedTitle.length > 100) {
      errors.title = 'Title cannot exceed 100 characters.';
    }

    if (rating < 1 || rating > 5) {
      errors.rating = 'Rating must be between 1 and 5 stars.';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      // Subtle GSAP vibration shake on error
      if (modalRef.current) {
        gsap.fromTo(
          modalRef.current,
          { x: -8 },
          {
            x: 8,
            duration: 0.06,
            repeat: 3,
            yoyo: true,
            ease: 'power1.inOut',
            onComplete: () => {
              if (modalRef.current) gsap.set(modalRef.current, { x: 0 });
            },
          }
        );
      }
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
          title: trimmedTitle || undefined,
          content: trimmedContent,
          authorName: trimmedAuthor || undefined,
          productId,
        }),
      });

      const json = await res.json();

      if (!res.ok) {
        const nextErrors: typeof formErrors = {};
        if (json.details?.content) nextErrors.content = json.details.content[0];
        if (json.details?.authorName) nextErrors.authorName = json.details.authorName[0];
        if (json.details?.title) nextErrors.title = json.details.title[0];
        if (json.details?.rating) nextErrors.rating = json.details.rating[0];

        nextErrors.general = json.error || 'Failed to submit review. Please try again.';
        setFormErrors(nextErrors);

        if (modalRef.current) {
          gsap.fromTo(
            modalRef.current,
            { x: -8 },
            {
              x: 8,
              duration: 0.06,
              repeat: 3,
              yoyo: true,
              ease: 'power1.inOut',
              onComplete: () => {
                if (modalRef.current) gsap.set(modalRef.current, { x: 0 });
              },
            }
          );
        }
        return;
      }

      // Success
      toast.success(json.message || 'Review submitted for moderation!');
      setIsSubmitted(true);
      if (onSuccess) {
        onSuccess();
      }

      // Telemetry
      try {
        trackEvent('review_submitted', {
          product: productId,
          rating,
        });
        trackPostHogEvent(POSTHOG_EVENTS.CTA_CLICKED, {
          cta_name: 'review_submitted',
          location: `${productId}_review_modal`,
          page: typeof window !== 'undefined' ? window.location.pathname : `/${productId}`,
        });
      } catch {
        // Non-blocking telemetry
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Network error occurred while submitting review.';
      setFormErrors({ general: msg });
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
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
        className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
        aria-hidden="true"
      />

      {/* ── GSAP POP-UP MENU CARD IN MIDDLE OF SCREEN ── */}
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-lg w-full bg-[#FAF7F2] dark:bg-[#1A181F] text-[#171613] dark:text-[#F7F3E8] border border-[#171613]/15 dark:border-white/15 rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-[0_24px_64px_rgba(0,0,0,0.6)] z-10 my-auto max-h-[90vh] overflow-y-auto"
      >
        {/* Brand Ambient Accent Top Bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#4A2E4F] via-[#3C5B4E] to-[#B5654A]" />

        {isSubmitted ? (
          /* ── SUCCESS STATE SCREEN ── */
          <div ref={successRef} className="py-6 sm:py-8 text-center flex flex-col items-center">
            <div
              ref={checkIconRef}
              className="w-16 h-16 rounded-2xl bg-[#3C5B4E]/15 text-[#3C5B4E] dark:text-[#9EC4AF] flex items-center justify-center mb-4 shadow-inner"
            >
              <CheckCircle2 size={36} />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#3C5B4E]/10 text-[#3C5B4E] dark:text-[#9EC4AF] border border-[#3C5B4E]/30 mb-3">
              <Sparkles size={12} />
              <span>Submission Received</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-[#171613] dark:text-[#F7F3E8] tracking-tight mb-2">
              Thank You for Reviewing {productName}!
            </h3>

            <p className="text-xs sm:text-sm text-[#171613]/70 dark:text-[#F7F3E8]/70 max-w-md mx-auto leading-relaxed mb-6">
              Your feedback has been submitted to the Aformix review queue. To preserve honest community standards, reviews appear publicly once verified by our moderation team.
            </p>

            <button
              type="button"
              onClick={handleAnimatedClose}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold bg-[#3C5B4E] hover:bg-[#324b40] text-[#F7F3E8] shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              <span>Back to {productName}</span>
              <ArrowRight size={14} />
            </button>
          </div>
        ) : (
          /* ── REVIEW FORM ── */
          <>
            {/* Modal Header */}
            <div className="review-stagger-item flex items-center justify-between mb-5 pb-3.5 border-b border-[#171613]/10 dark:border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#4A2E4F]/10 dark:bg-[#4A2E4F]/25 text-[#4A2E4F] dark:text-[#DDB5D7] flex items-center justify-center">
                  <Star size={18} className="fill-current text-amber-500" />
                </div>
                <div>
                  <h3 id="write-review-title" className="text-base sm:text-lg font-bold leading-tight">
                    Write a Review for {productName}
                  </h3>
                  <p className="text-[11px] text-[#171613]/60 dark:text-[#F7F3E8]/60 font-mono">
                    Aformix Community Experience
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAnimatedClose}
                disabled={isSubmitting}
                className="p-1.5 rounded-xl text-[#171613]/60 hover:text-[#171613] dark:text-white/60 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-50"
                aria-label="Close review dialog"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmitReview} className="space-y-4">
              {formErrors.general && (
                <div className="review-stagger-item p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-600 dark:text-rose-400 text-xs font-medium flex items-start gap-2">
                  <AlertCircle size={16} className="shrink-0 mt-0.5" />
                  <span>{formErrors.general}</span>
                </div>
              )}

              {/* Star Rating Picker */}
              <div className="review-stagger-item">
                <label className="block text-xs font-bold uppercase tracking-wider mb-2 font-mono text-[#171613]/70 dark:text-[#F7F3E8]/70">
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
                          className="p-1 text-amber-500 focus:outline-none focus:scale-110 hover:scale-120 active:scale-95 transition-transform duration-150 cursor-pointer"
                          aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
                        >
                          <Star
                            size={28}
                            className={isFilled ? 'fill-amber-500 text-amber-500' : 'text-[#171613]/20 dark:text-white/20'}
                          />
                        </button>
                      );
                    })}
                  </div>
                  <span className="text-xs font-mono font-bold text-[#171613]/70 dark:text-[#F7F3E8]/70">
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
                    className="text-xs font-bold uppercase tracking-wider font-mono text-[#171613]/70 dark:text-[#F7F3E8]/70"
                  >
                    Headline / Title (Optional)
                  </label>
                  {title.length > 0 && (
                    <span className="text-[10px] font-mono text-[#171613]/50 dark:text-[#F7F3E8]/50">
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
                      : 'border-[#171613]/15 dark:border-white/15 focus:ring-[#009FA8]/50'
                  } bg-white/70 dark:bg-black/30 text-xs sm:text-sm text-[#171613] dark:text-[#F7F3E8] focus:outline-none focus:ring-2 disabled:opacity-50`}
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
                    className="text-xs font-bold uppercase tracking-wider font-mono text-[#171613]/70 dark:text-[#F7F3E8]/70"
                  >
                    Your Name (Optional for guests)
                  </label>
                  {authorName.length > 0 && (
                    <span className="text-[10px] font-mono text-[#171613]/50 dark:text-[#F7F3E8]/50">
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
                      : 'border-[#171613]/15 dark:border-white/15 focus:ring-[#009FA8]/50'
                  } bg-white/70 dark:bg-black/30 text-xs sm:text-sm text-[#171613] dark:text-[#F7F3E8] focus:outline-none focus:ring-2 disabled:opacity-50`}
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
                    className="text-xs font-bold uppercase tracking-wider font-mono text-[#171613]/70 dark:text-[#F7F3E8]/70"
                  >
                    Your Review <span className="text-rose-500">*</span>
                  </label>
                  <span
                    className={`text-[11px] font-mono ${
                      content.trim().length > 0 && content.trim().length < 10
                        ? 'text-amber-500 font-bold'
                        : 'text-[#171613]/50 dark:text-[#F7F3E8]/50'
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
                      : 'border-[#171613]/15 dark:border-white/15 focus:ring-[#009FA8]/50'
                  } bg-white/70 dark:bg-black/30 text-xs sm:text-sm text-[#171613] dark:text-[#F7F3E8] focus:outline-none focus:ring-2 resize-none disabled:opacity-50`}
                />
                {formErrors.content && (
                  <p className="text-[11px] text-rose-500 mt-1">{formErrors.content}</p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="review-stagger-item flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5 sm:gap-3 pt-3.5 border-t border-[#171613]/10 dark:border-white/10">
                <button
                  type="button"
                  onClick={handleAnimatedClose}
                  disabled={isSubmitting}
                  className="px-4 py-2.5 rounded-full text-xs font-bold text-[#171613]/70 dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer disabled:opacity-50 text-center order-2 sm:order-1"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold bg-[#3C5B4E] hover:bg-[#324b40] text-[#F7F3E8] shadow-md hover:shadow-lg transition-all disabled:opacity-50 cursor-pointer text-center order-1 sm:order-2"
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
