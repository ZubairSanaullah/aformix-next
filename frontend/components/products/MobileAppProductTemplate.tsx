'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import Image from 'next/image';
import { MobileAppProduct } from '@/types/product';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  CalendarPlus,
  Maximize2,
  X,
  Users,
  Repeat,
  BellRing,
  Home,
} from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { trackPostHogEvent, POSTHOG_EVENTS } from '@/lib/analytics/events';
import { useDevPreview } from './useDevPreview';

// Dynamically import full launch preview exclusively in development
const NymboFullLaunchExperience =
  process.env.NODE_ENV !== 'production'
    ? dynamic(() => import('./NymboFullLaunchExperience'), { ssr: false })
    : null;

interface MobileAppProductTemplateProps {
  product: MobileAppProduct;
}

export default function MobileAppProductTemplate({
  product,
}: MobileAppProductTemplateProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isDev = process.env.NODE_ENV !== 'production';
  const [isPreviewActive, togglePreview] = useDevPreview();

  // Close modal on Escape key press
  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  const handleCalendarClick = (location: 'hero' | 'timeline') => {
    try {
      trackEvent('cta_click', {
        cta_name: 'add_launch_date_to_calendar',
        product: product.slug || 'nymbo',
        location,
      });
      trackPostHogEvent(POSTHOG_EVENTS.CTA_CLICKED, {
        cta_name: 'add_launch_date_to_calendar',
        location: `nymbo_${location}`,
        page: '/products/nymbo',
        destination: '/products/nymbo/nymbo-launch.ics',
      });
    } catch {
      // Analytics must never block calendar download
    }
  };

  // If in development mode and preview is active, render full launch experience
  if (isDev && isPreviewActive && NymboFullLaunchExperience) {
    return (
      <div
        id="nymbo-launch-page"
        data-brand="nymbo"
        data-product={product.slug}
        className="min-h-screen pt-28 sm:pt-32 pb-24 relative bg-[var(--color-bg)] text-[var(--color-text)] transition-colors duration-300 overflow-hidden"
      >
        <NymboFullLaunchExperience onExitPreview={togglePreview} />
      </div>
    );
  }

  return (
    <div
      id="nymbo-launch-page"
      data-brand="nymbo"
      data-product={product.slug}
      className="min-h-screen pt-28 sm:pt-32 pb-24 relative bg-[var(--color-bg)] text-[var(--color-text)] transition-colors duration-300 overflow-hidden"
    >
      {/* Background ambient glows in NYMBO plum & forest */}
      <div
        className="nymbo-glow-plum top-1/4 -right-24 w-[500px] h-[400px]"
        aria-hidden="true"
      />
      <div
        className="nymbo-glow-forest bottom-1/3 -left-20 w-[450px] h-[350px]"
        aria-hidden="true"
      />

      {/* Top Back Navigation & Parent Endorsement */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 mb-8 sm:mb-10 relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/products" className="product-back-link group">
            <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to Products</span>
          </Link>

          <span className="nymbo-parent-endorsement" aria-label="Parent company attribution">
            An Aformix Product
          </span>
        </div>
      </div>

      {/* ── HERO SECTION ── */}
      <section
        className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 mb-20 sm:mb-28"
        aria-labelledby="nymbo-hero-heading"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Headline & Launch Details */}
          <div className="lg:col-span-7">
            {/* NYMBO Brand Logo (Prominent, single /products/nymbo.png) */}
            <div className="mb-6 sm:mb-8">
              <div
                data-cursor-hidden="true"
                data-product-logo="true"
                className="product-logo relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/10 dark:ring-white/15 bg-gradient-to-br from-white/10 to-transparent cursor-default"
              >
                <Image
                  src="/products/nymbo.png"
                  alt="NYMBO logo"
                  width={128}
                  height={128}
                  className="w-full h-full object-cover rounded-3xl pointer-events-none"
                  priority
                />
              </div>
            </div>

            {/* Launch Timeline & Category Badges */}
            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-[#4A2E4F]/10 text-[#4A2E4F] dark:text-[#F7F3E8] border border-[#4A2E4F]/25">
                <Calendar size={13} className="text-[#B5654A]" />
                Public Launch · 28 October 2026
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wider uppercase bg-[#3C5B4E]/10 text-[#3C5B4E] dark:text-[#F7F3E8]/85 border border-[#3C5B4E]/25">
                Private Beta: 26 Oct
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase text-[#B5654A] bg-[#B5654A]/10 border border-[#B5654A]/25">
                Household Commitments
              </span>
            </div>

            {/* Editorial Headline */}
            <h1
              id="nymbo-hero-heading"
              className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight mb-6 leading-[1.05] text-[#171613] dark:text-[#F7F3E8]"
            >
              Your household, in sync.
            </h1>

            {/* Concise Supporting Copy */}
            <p className="text-base sm:text-xl font-medium leading-relaxed text-[#171613]/85 dark:text-[#F7F3E8]/85 mb-8 max-w-xl">
              NYMBO brings together recurring bills, renewals, important dates, shared tasks, and household coordination into one calm, dependable place.
            </p>

            {/* Primary Calendar CTA */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
              <a
                href="/products/nymbo/nymbo-launch.ics"
                download="nymbo-launch.ics"
                onClick={() => handleCalendarClick('hero')}
                className="nymbo-btn-calendar group"
                aria-label="Add NYMBO public launch date to calendar"
              >
                <CalendarPlus size={18} className="transition-transform group-hover:scale-110" />
                <span>Add launch date to calendar</span>
              </a>

              <span className="text-xs font-mono text-[var(--color-text-muted)] leading-relaxed">
                Wednesday, 28 October 2026 · Android
              </span>
            </div>

            {/* Target Platform Notice */}
            <div className="pt-4 border-t border-[var(--color-glass-border)] flex items-center gap-3 text-xs font-mono text-[var(--color-text-muted)]">
              <span className="font-bold text-[#171613] dark:text-[#F7F3E8]">Target Platform:</span>
              <span className="px-2.5 py-0.5 rounded-md bg-[#3C5B4E]/10 text-[#3C5B4E] dark:text-[#F7F3E8] border border-[#3C5B4E]/20 font-bold">
                Android 10+
              </span>
              <span className="text-[var(--color-text-muted)]">
                · Early access by invitation
              </span>
            </div>
          </div>

          {/* Right Column: Principal Visual (Elia-1 Illustration) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div
              className="relative w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl border border-black/10 dark:border-white/15 bg-[#171613] p-3 transition-transform duration-500 hover:-translate-y-1 group/art"
            >
              {/* Image Frame */}
              <div
                className="relative aspect-[9/16] rounded-2xl overflow-hidden bg-black/40 cursor-pointer"
                onClick={() => setIsModalOpen(true)}
                title="Click to view full illustration concept"
              >
                <Image
                  src="/products/Elia-1.png"
                  alt="Elia — Everyday Household Harmony official concept illustration"
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 380px"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover/art:scale-105"
                  priority
                />

                {/* Subtle bottom vignette with badge */}
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent">
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#3C5B4E] text-[#F7F3E8] font-bold">
                    Concept Artwork
                  </span>
                  <p className="text-xs font-bold text-white mt-1.5">
                    Elia — Everyday Household Harmony
                  </p>
                  <p className="text-[11px] text-white/70 font-mono">
                    Official illustration concept for NYMBO
                  </p>
                </div>
              </div>

              {/* Caption & Modal Trigger */}
              <div className="mt-3 px-2 flex items-center justify-between text-xs text-white/75">
                <span className="font-mono text-[11px]">Brand Illustration</span>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center gap-1 font-mono text-[#F7F3E8] hover:text-[#B5654A] transition-colors cursor-pointer text-[11px] font-bold"
                >
                  <Maximize2 size={12} />
                  <span>Enlarge Artwork</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 1: THE PROBLEM ── */}
      <section
        className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 mb-20 sm:mb-28"
        aria-labelledby="problem-heading"
      >
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="text-xs font-mono font-bold tracking-[0.25em] uppercase text-[#B5654A] mb-3 block">
            The Reality of Shared Living
          </span>
          <h2
            id="problem-heading"
            className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#171613] dark:text-[#F7F3E8] mb-5 leading-tight"
          >
            The quiet mental load of running a home.
          </h2>
          <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
            Running a household requires managing dozens of recurring obligations. When those commitments live in separate heads, calendar clutter, or message threads, things inevitably slip.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="nymbo-card">
            <div className="w-10 h-10 rounded-xl bg-[#4A2E4F]/10 text-[#4A2E4F] dark:text-[#F7F3E8] flex items-center justify-center mb-4">
              <Repeat size={20} />
            </div>
            <h3 className="text-base sm:text-lg font-bold mb-2 text-[#171613] dark:text-[#F7F3E8]">
              Unseen Renewals
            </h3>
            <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
              Insurance terms, maintenance cycles, and recurring utilities renew unnoticed until the charge lands.
            </p>
          </div>

          <div className="nymbo-card">
            <div className="w-10 h-10 rounded-xl bg-[#3C5B4E]/10 text-[#3C5B4E] dark:text-[#F7F3E8] flex items-center justify-center mb-4">
              <BellRing size={20} />
            </div>
            <h3 className="text-base sm:text-lg font-bold mb-2 text-[#171613] dark:text-[#F7F3E8]">
              Reminder Friction
            </h3>
            <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
              Nagging each other about who is handling what damages domestic harmony and causes unnecessary stress.
            </p>
          </div>

          <div className="nymbo-card">
            <div className="w-10 h-10 rounded-xl bg-[#B5654A]/10 text-[#B5654A] dark:text-[#F7F3E8] flex items-center justify-center mb-4">
              <Users size={20} />
            </div>
            <h3 className="text-base sm:text-lg font-bold mb-2 text-[#171613] dark:text-[#F7F3E8]">
              Fragmented Context
            </h3>
            <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
              Domestic details scattered across WhatsApp messages, emails, and fridge post-its without a single source of truth.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: VERIFIED CAPABILITIES ── */}
      <section
        className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 mb-20 sm:mb-28"
        aria-labelledby="capabilities-heading"
      >
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.25em] uppercase text-[#3C5B4E] dark:text-[#F7F3E8]/80 mb-3 block">
            Verified Capabilities
          </span>
          <h2
            id="capabilities-heading"
            className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#171613] dark:text-[#F7F3E8] mb-4 leading-tight"
          >
            Built for domestic commitments.
          </h2>
          <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
            NYMBO is engineered specifically around household commitments, keeping everyone aligned without complexity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="nymbo-card flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#4A2E4F]/10 text-[#4A2E4F] dark:text-[#F7F3E8] flex items-center justify-center mb-5">
                <CheckCircle2 size={22} />
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2.5 text-[#171613] dark:text-[#F7F3E8]">
                Recurring Commitments & Renewals
              </h3>
              <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                Keep bills, subscriptions, insurance renewals, and maintenance agreements organized and accountable well before deadlines arrive.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[var(--color-glass-border)] text-[11px] font-mono font-bold uppercase text-[#4A2E4F] dark:text-[#F7F3E8]/70">
              Proactive visibility · Never missed
            </div>
          </div>

          <div className="nymbo-card flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#3C5B4E]/10 text-[#3C5B4E] dark:text-[#F7F3E8] flex items-center justify-center mb-5">
                <Users size={22} />
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2.5 text-[#171613] dark:text-[#F7F3E8]">
                Household Coordination
              </h3>
              <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                Shared clarity across household members on who is taking care of domestic tasks, eliminating redundant checks and guesswork.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[var(--color-glass-border)] text-[11px] font-mono font-bold uppercase text-[#3C5B4E] dark:text-[#F7F3E8]/70">
              Calm coordination · No nagging
            </div>
          </div>

          <div className="nymbo-card flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#B5654A]/10 text-[#B5654A] dark:text-[#F7F3E8] flex items-center justify-center mb-5">
                <Calendar size={22} />
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2.5 text-[#171613] dark:text-[#F7F3E8]">
                Important Dates & Milestones
              </h3>
              <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                Structured scheduling for household routines, service visits, vehicle inspections, and family commitments from pending to done.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[var(--color-glass-border)] text-[11px] font-mono font-bold uppercase text-[#B5654A] dark:text-[#F7F3E8]/70">
              Structured Milestones · On Schedule
            </div>
          </div>

          <div className="nymbo-card flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#171613]/10 dark:bg-white/10 text-[#171613] dark:text-[#F7F3E8] flex items-center justify-center mb-5">
                <Home size={22} />
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2.5 text-[#171613] dark:text-[#F7F3E8]">
                Shared Domestic Visibility
              </h3>
              <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                A unified domestic view for partners, families, or co-living spaces, built for mutual peace of mind rather than corporate micromanagement.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[var(--color-glass-border)] text-[11px] font-mono font-bold uppercase text-[#171613] dark:text-[#F7F3E8]/70">
              Domestic Record · Clear & Focused
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: ELIA-LED PRODUCT GLIMPSE ── */}
      <section
        className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 mb-20 sm:mb-28"
        aria-labelledby="product-glimpse-heading"
      >
        <div className="p-8 sm:p-12 rounded-3xl bg-[#171613] text-[#F7F3E8] border border-white/15 overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-mono font-bold tracking-[0.25em] uppercase text-[#B5654A] mb-3 block">
                Brand Ethos
              </span>
              <h2
                id="product-glimpse-heading"
                className="text-2xl sm:text-4xl font-black tracking-tight mb-4 leading-tight"
              >
                Designed for the rhythm of home.
              </h2>
              <p className="text-sm sm:text-base text-[#F7F3E8]/80 leading-relaxed mb-6">
                NYMBO was born from the understanding that household management should feel calm, warm, and natural — not like filling out spreadsheets or managing enterprise tickets.
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#F7F3E8]/70">
                <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15">
                  Concept Artwork · Elia
                </span>
                <span>Genuine Android screenshots will follow upon release approval.</span>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-48 sm:w-56 aspect-[9/16] rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
                <Image
                  src="/products/Elia-1.png"
                  alt="Elia brand illustration concept"
                  fill
                  sizes="(max-width: 640px) 192px, 224px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: LAUNCH TIMELINE & SECOND CTA ── */}
      <section
        className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center"
        aria-labelledby="timeline-heading"
      >
        <span className="text-xs font-mono font-bold tracking-[0.25em] uppercase text-[#B5654A] mb-3 block">
          Launch Schedule
        </span>
        <h2
          id="timeline-heading"
          className="text-3xl sm:text-5xl font-black tracking-tight text-[#171613] dark:text-[#F7F3E8] mb-6 leading-tight"
        >
          Mark your calendar for NYMBO.
        </h2>

        {/* Timeline Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto mb-8 text-left">
          <div className="p-5 rounded-2xl border border-[var(--color-glass-border)] bg-[var(--color-surface)]/60">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#3C5B4E] dark:text-[#F7F3E8]/80 font-bold block mb-1">
              Phase 1 · Private Beta
            </span>
            <p className="text-lg font-bold text-[#171613] dark:text-[#F7F3E8]">
              Monday, 26 October 2026
            </p>
            <p className="text-xs text-[var(--color-text-muted)] mt-1">
              Private testing group for early household feedback.
            </p>
          </div>

          <div className="p-5 rounded-2xl border-2 border-[#4A2E4F]/40 bg-[#4A2E4F]/5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#4A2E4F] dark:text-[#F7F3E8] font-bold block mb-1">
              Phase 2 · Public Launch
            </span>
            <p className="text-lg font-bold text-[#171613] dark:text-[#F7F3E8]">
              Wednesday, 28 October 2026
            </p>
            <p className="text-xs text-[var(--color-text-muted)] mt-1">
              Public Android release for all households.
            </p>
          </div>
        </div>

        {/* Second Calendar CTA */}
        <div className="inline-flex flex-col items-center gap-3">
          <a
            href="/products/nymbo/nymbo-launch.ics"
            download="nymbo-launch.ics"
            onClick={() => handleCalendarClick('timeline')}
            className="nymbo-btn-calendar group"
            aria-label="Add NYMBO public launch date to calendar (Wednesday, 28 October 2026)"
          >
            <CalendarPlus size={18} className="transition-transform group-hover:scale-110" />
            <span>Add launch date to calendar</span>
          </a>
          <span className="text-xs font-mono text-[var(--color-text-muted)]">
            Downloads valid all-day .ics calendar event
          </span>
        </div>
      </section>

      {/* Concept Illustration Lightbox Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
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
            <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-black/40">
              <Image
                src="/products/Elia-1.png"
                alt="Elia — NYMBO Concept Artwork"
                fill
                sizes="(max-width: 640px) 90vw, 480px"
                className="object-cover"
                priority
              />
            </div>
            <p className="text-xs font-bold text-white mt-3 text-center">
              Elia — Everyday Household Harmony
            </p>
          </div>
        </div>
      )}

      {/* ── DEVELOPMENT-ONLY PREVIEW TOGGLE (Fallback for AltGr & Touch) ── */}
      {isDev && (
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
