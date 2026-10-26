'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  CalendarPlus,
  X,
  Sparkles,
  Edit3,
} from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { trackPostHogEvent, POSTHOG_EVENTS } from '@/lib/analytics/events';
import { useDevPreview } from './useDevPreview';
import NymboFullLaunchExperience from './NymboFullLaunchExperience';
import WriteReviewModal from './nymbo-listing/WriteReviewModal';
import PlayStoreFaq from './nymbo-listing/PlayStoreFaq';

interface NymboTeaserExperienceProps {
  enableReveal?: boolean;
}

export default function NymboTeaserExperience({
  enableReveal = true,
}: NymboTeaserExperienceProps = {}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [isPreviewActive, togglePreview] = useDevPreview(enableReveal);

  // Close modal on Escape key press
  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  const handleCalendarClick = (location: 'teaser') => {
    try {
      trackEvent('cta_click', {
        cta_name: 'add_launch_date_to_calendar',
        product: 'nymbo',
        location,
      });
      trackPostHogEvent(POSTHOG_EVENTS.CTA_CLICKED, {
        cta_name: 'add_launch_date_to_calendar',
        location: `nymbo_${location}`,
        page: '/nymbo',
        destination: '/products/nymbo/nymbo-launch.ics',
      });
    } catch {
      // Analytics must never block calendar download
    }
  };

  // If developer/reveal preview is active, render the full launch experience with Navbar & Footer
  if (enableReveal && isPreviewActive) {
    return <NymboFullLaunchExperience standalone={true} />;
  }

  return (
    <div
      id="nymbo-launch-page"
      data-brand="nymbo"
      className="relative w-full min-h-screen min-h-[100dvh] flex flex-col justify-between overflow-x-hidden overflow-y-auto bg-[#0C0B0E] text-[#F7F3E8]"
    >
      {/* Background ambient glows in NYMBO plum, forest, and copper */}
      <div
        className="nymbo-glow-plum top-[-10%] right-[-10%] w-[550px] h-[550px] opacity-25"
        aria-hidden="true"
      />
      <div
        className="nymbo-glow-forest bottom-[-15%] left-[-10%] w-[600px] h-[500px] opacity-20"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[#B5654A] filter blur-[160px] opacity-10 pointer-events-none"
        aria-hidden="true"
      />

      {/* Architectural subtle grid pattern */}
      <div className="product-page-grid opacity-10" aria-hidden="true" />

      {/* ── TOP NAVIGATION BAR ── */}
      <header className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-10 py-4 sm:py-6 flex items-center justify-between gap-3">
        <Link
          href="/products"
          className="product-back-link group !bg-white/[0.04] !border-white/10 hover:!border-[#009FA8]/40 hover:!bg-[#009FA8]/10 !text-white/75 hover:!text-white !px-3 !py-1.5 sm:!px-4 sm:!py-2 text-[11px] sm:text-xs shrink-0"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
          <span>Back to Products</span>
        </Link>

        <span
          className="nymbo-parent-endorsement !text-[#B5654A] font-mono tracking-[0.2em] sm:tracking-[0.25em] text-[10px] sm:text-xs font-bold uppercase text-right"
          aria-label="Parent company attribution"
        >
          An Aformix Product
        </span>
      </header>

      {/* ── CENTER TEASER HERO ── */}
      <main className="relative z-20 w-full max-w-4xl mx-auto px-4 sm:px-10 py-6 sm:py-8 lg:my-auto flex flex-col items-center text-center">
        {/* NYMBO App Icon */}
        <div className="mb-4 sm:mb-6">
          <div
            data-cursor-hidden="true"
            data-product-logo="true"
            className="product-logo relative w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-[20px] sm:rounded-[28px] overflow-hidden shadow-[0_16px_45px_rgba(74,46,79,0.5)] ring-1 ring-white/20 bg-gradient-to-br from-white/15 to-transparent cursor-default transition-transform duration-300 hover:scale-105"
          >
            <Image
              src="/products/nymbo.png"
              alt="NYMBO logo"
              width={112}
              height={112}
              className="w-full h-full object-cover rounded-[20px] sm:rounded-[28px] pointer-events-none"
              priority
            />
          </div>
        </div>

        {/* Status Pill */}
        <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold tracking-wider uppercase bg-white/[0.05] border border-white/10 text-white/80 mb-3.5 sm:mb-5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Coming November 2026 · Android</span>
        </div>

        {/* Brand Headline */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-3 sm:mb-4 leading-[1.08] text-[#F7F3E8] max-w-2xl sm:max-w-none">
          <span className="sr-only">NYMBO — </span>
          Your household, in sync.
        </h1>

        {/* Short, Calm Supporting Copy */}
        <p className="text-sm sm:text-base md:text-lg font-medium leading-relaxed text-[#F7F3E8]/80 max-w-lg sm:max-w-xl mx-auto mb-5 sm:mb-7">
          A calm, shared home for recurring bills, renewals, routines, and everyday family coordination.
        </p>

        {/* Launch Schedule Dock */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 mb-6 sm:mb-8 text-xs font-mono w-full max-w-xs sm:max-w-none">
          <span className="w-full sm:w-auto text-center px-3.5 py-1.5 rounded-full bg-[#3C5B4E]/25 text-[#9EC4AF] border border-[#3C5B4E]/40 font-bold">
            Private Beta: 2 Nov 2026
          </span>
          <span className="text-white/30 hidden sm:inline">•</span>
          <span className="w-full sm:w-auto text-center px-3.5 py-1.5 rounded-full bg-[#4A2E4F]/35 text-[#DDB5D7] border border-[#4A2E4F]/50 font-bold">
            Public Launch: 4 Nov 2026
          </span>
        </div>

        {/* Primary Calendar CTA */}
        <div className="flex flex-col items-center gap-2.5 w-full max-w-xs sm:max-w-none">
          <a
            href="/products/nymbo/nymbo-launch.ics"
            download="nymbo-launch.ics"
            onClick={() => handleCalendarClick('teaser')}
            className="nymbo-btn-calendar w-full sm:w-auto !py-3.5 !px-6 sm:!px-8 text-sm sm:text-base font-bold shadow-[0_8px_32px_rgba(74,46,79,0.55)] hover:shadow-[0_12px_40px_rgba(60,91,78,0.65)] group text-center"
            aria-label="Add NYMBO public launch date to calendar (Wednesday, 4 November 2026)"
          >
            <CalendarPlus size={18} className="shrink-0 transition-transform group-hover:scale-110" />
            <span>Add launch date to calendar</span>
          </a>
          <span className="text-[11px] sm:text-xs font-mono text-white/50 text-center">
            Wednesday, 4 November 2026 · Android
          </span>
        </div>

        {/* Action Dock: Artwork Sneak Peek & Community Reviews */}
        <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3 w-full max-w-xs sm:max-w-none">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 text-xs font-mono text-white/70 hover:text-white transition-colors cursor-pointer py-2 px-3.5 rounded-full hover:bg-white/5 border border-white/10 hover:border-white/20 group"
          >
            <Sparkles size={13} className="text-[#B5654A] shrink-0 group-hover:scale-110 transition-transform" />
            <span>Preview Concept Artwork</span>
          </button>

          <button
            type="button"
            onClick={() => setIsReviewModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 text-xs font-mono text-[#DDB5D7] hover:text-white transition-colors cursor-pointer py-2 px-3.5 rounded-full bg-[#4A2E4F]/35 hover:bg-[#4A2E4F]/55 border border-[#4A2E4F]/50 hover:border-[#DDB5D7]/50 shadow-sm transition-all group"
            id="nymbo-write-review-teaser-btn"
          >
            <Edit3 size={13} className="text-[#DDB5D7] shrink-0 group-hover:scale-110 transition-transform" />
            <span>Write a Review / Feedback</span>
          </button>
        </div>
      </main>

      {/* ── PUBLIC ACCESSIBLE FAQ SECTION ── */}
      <section className="relative z-20 w-full max-w-4xl mx-auto px-4 sm:px-10 py-10 sm:py-16">
        <PlayStoreFaq variant="teaser" />
      </section>

      {/* ── BOTTOM BAR ── */}
      <footer className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-10 py-4 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3 border-t border-white/[0.06] text-xs font-mono text-white/45 text-center sm:text-left">
        <span>© 2026 Aformix. All rights reserved.</span>
        <div className="flex items-center gap-4">
          <Link
            href="/nymbo/privacy-policy"
            className="text-white/60 hover:text-white transition-colors underline-offset-4 hover:underline"
          >
            Privacy Policy
          </Link>
          <span className="text-[11px] text-white/30 font-mono">NYMBO · Android Pre-release</span>
        </div>
      </footer>

      {/* ── CONCEPT ILLUSTRATION LIGHTBOX MODAL ── */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative max-w-sm sm:max-w-md w-full max-h-[92vh] flex flex-col items-center bg-[#171613] border border-white/20 rounded-3xl p-4 sm:p-5 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between w-full mb-3 px-1">
              <span className="text-xs font-mono uppercase tracking-wider text-[#B5654A] font-bold">
                NYMBO · Concept Artwork
              </span>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-black/40 shadow-inner border border-white/10">
              <Image
                src="/products/Elia-1.png"
                alt="Elia — Everyday Household Harmony official concept illustration"
                fill
                sizes="(max-width: 640px) 90vw, 480px"
                className="object-cover object-top"
                priority
              />
            </div>

            <div className="mt-3 text-center">
              <p className="text-xs font-bold text-white">
                Elia — Everyday Household Harmony
              </p>
              <p className="text-[11px] text-white/60 font-mono mt-0.5">
                Official illustration concept for NYMBO family routines
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ── WRITE A REVIEW POPUP MODAL (CENTERED WITH GSAP ANIMATIONS) ── */}
      <WriteReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        productId="nymbo"
        productName="NYMBO"
      />

      {/* ── DEVELOPMENT-ONLY PREVIEW TOGGLE (Fallback for AltGr & Touch) ── */}
      {process.env.NODE_ENV !== 'production' && enableReveal && (
        <button
          type="button"
          onClick={togglePreview}
          className="nymbo-dev-floating-toggle"
          aria-label="Toggle full launch preview mode"
          title="Toggle between Public Teaser and Full Launch Experience (Ctrl+Alt+N)"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>DEV: Preview Launch (Ctrl+Alt+N)</span>
        </button>
      )}
    </div>
  );
}
