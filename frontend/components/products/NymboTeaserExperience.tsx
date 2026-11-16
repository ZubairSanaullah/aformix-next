'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  X,
  Sparkles,
  Edit3,
  CreditCard,
  ShieldCheck,
  Users,
  Calendar,
  Home,
  FileText,
} from 'lucide-react';
import { useDevPreview } from './useDevPreview';
import NymboFullLaunchExperience from './NymboFullLaunchExperience';
import WriteReviewModal from './nymbo-listing/WriteReviewModal';
import PlayStoreFaq from './nymbo-listing/PlayStoreFaq';

interface NymboTeaserExperienceProps {
  enableReveal?: boolean;
}

const NYMBO_CORE_CAPABILITIES = [
  {
    icon: CreditCard,
    title: 'Recurring Bills',
    description:
      'Keep utility cycles, subscription renewals, and domestic payment cadences predictable and accounted for before due dates arrive.',
    tag: 'Bills & Cycles',
  },
  {
    icon: ShieldCheck,
    title: 'Renewals & Policies',
    description:
      'Organize insurance policies, vehicle registrations, domestic contracts, and warranty expirations with quiet advance notice.',
    tag: 'Renewals',
  },
  {
    icon: Users,
    title: 'Shared Responsibilities',
    description:
      'Clear accountability for who is handling what across the home, eliminating reminder fatigue, guesswork, and fragmented chats.',
    tag: 'Coordination',
  },
  {
    icon: Calendar,
    title: 'Routines & Milestones',
    description:
      'Structured rhythms for seasonal domestic chores, HVAC filter replacements, service visits, and family milestones from start to finish.',
    tag: 'Routines',
  },
  {
    icon: Home,
    title: 'Private Household Space',
    description:
      'A single shared environment partitioned on secure servers exclusively for your household. Clean, synchronized visibility for every member.',
    tag: 'Shared Home',
  },
  {
    icon: FileText,
    title: 'Records & Attachments',
    description:
      'Safely attach manuals, receipts, and policies directly to commitments with access-mediated protection and zero external exposure.',
    tag: 'Records',
  },
];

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

  // If developer/reveal preview is active, render the full launch experience with Navbar & Footer
  if (enableReveal && isPreviewActive) {
    return <NymboFullLaunchExperience standalone={true} />;
  }

  return (
    <div
      id="nymbo-launch-page"
      data-brand="nymbo"
      className="relative w-full min-h-screen min-h-[100dvh] flex flex-col justify-between overflow-x-hidden bg-[#F7F3E8] text-[#171613]"
    >
      {/* Background ambient glows in NYMBO plum, forest, and copper */}
      <div
        className="absolute top-[-5%] right-[-5%] w-[550px] h-[550px] rounded-full bg-[#4A2E4F] filter blur-[150px] opacity-[0.07] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-[40%] -left-[10%] w-[600px] h-[550px] rounded-full bg-[#3C5B4E] filter blur-[160px] opacity-[0.06] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-[5%] right-[5%] w-[450px] h-[450px] rounded-full bg-[#B5654A] filter blur-[160px] opacity-[0.04] pointer-events-none"
        aria-hidden="true"
      />

      {/* Architectural subtle grid pattern */}
      <div className="product-page-grid opacity-[0.035]" aria-hidden="true" />

      {/* ── SECTION A: TOP NAVIGATION BAR ── */}
      <header className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-5 sm:py-7 flex items-center justify-between gap-4">
        <Link
          href="/products"
          className="group inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/70 hover:bg-white text-[#171613]/80 hover:text-[#171613] border border-[#171613]/10 hover:border-[#4A2E4F]/30 text-xs font-medium transition-all shadow-sm"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform text-[#4A2E4F]" />
          <span>Back to Products</span>
        </Link>

        <span
          className="nymbo-parent-endorsement !text-[#B5654A] font-mono tracking-[0.2em] sm:tracking-[0.24em] text-[10px] sm:text-xs font-bold uppercase text-right"
          aria-label="Parent company attribution"
        >
          An Aformix Product
        </span>
      </header>

      {/* ── SECTION B: HERO SECTION ── */}
      <main className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-4 sm:pt-8 lg:pt-12 pb-12 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Product Identification & Value Proposition */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            {/* NYMBO App Icon + Brand Name */}
            <div className="flex items-center gap-3.5 mb-5 sm:mb-6">
              <div
                data-cursor-hidden="true"
                data-product-logo="true"
                className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-[18px] sm:rounded-[20px] overflow-hidden shadow-[0_10px_25px_rgba(74,46,79,0.15)] ring-1 ring-[#171613]/10 bg-white p-0.5 transition-transform duration-300 hover:scale-105"
              >
                <Image
                  src="/products/nymbo.png"
                  alt="NYMBO logo"
                  width={64}
                  height={64}
                  className="w-full h-full object-cover rounded-[16px] sm:rounded-[18px] pointer-events-none"
                  priority
                />
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-black tracking-tight text-[#171613]">
                  NYMBO
                </span>
                <p className="text-xs text-[#171613]/60 font-mono">
                  Household Harmony
                </p>
              </div>
            </div>

            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-mono font-semibold tracking-wide uppercase bg-white/80 border border-[#3C5B4E]/30 text-[#3C5B4E] mb-4 sm:mb-5 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#3C5B4E] animate-pulse" />
              <span>Android Pre-release · Syncing Soon</span>
            </div>

            {/* Brand Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] text-[#171613] mb-4 sm:mb-5">
              <span className="sr-only">NYMBO — </span>
              Your household, in sync.
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg lg:text-xl font-normal leading-relaxed text-[#171613]/80 max-w-xl mb-6 sm:mb-8">
              One calm place for the recurring bills, renewals, routines and responsibilities that keep your household running.
            </p>

            {/* Availability Note */}
            <div className="inline-flex items-center gap-2.5 py-2 px-3.5 sm:px-4 rounded-xl bg-white/60 border border-[#171613]/8 text-[11px] sm:text-xs text-[#171613]/70 font-mono mb-7 sm:mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B5654A] shrink-0" />
              <span>Direct Android package (APK) distribution in active preparation</span>
            </div>

            {/* Action Dock: Review / Feedback & Preview Concept Artwork */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setIsReviewModalOpen(true)}
                id="nymbo-write-review-teaser-btn"
                className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-[#F7F3E8] bg-[#4A2E4F] hover:bg-[#3C5B4E] active:scale-[0.98] transition-all cursor-pointer py-3 px-5 sm:px-6 rounded-full shadow-[0_8px_20px_-4px_rgba(74,46,79,0.35)] group"
              >
                <Edit3 size={15} className="text-[#C99DD1] group-hover:scale-110 transition-transform" />
                <span>Write a Review / Feedback</span>
              </button>

              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-[#171613] hover:text-[#4A2E4F] bg-white/80 hover:bg-white border border-[#171613]/12 hover:border-[#4A2E4F]/30 active:scale-[0.98] transition-all cursor-pointer py-3 px-5 sm:px-6 rounded-full shadow-sm group"
              >
                <Sparkles size={15} className="text-[#B5654A] group-hover:scale-110 transition-transform" />
                <span>Preview Concept Artwork</span>
              </button>
            </div>
          </div>

          {/* Right Column: Approved Hero Artwork with Elia */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-end w-full">
            <div className="relative w-full max-w-xl group">
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_20px_50px_-15px_rgba(74,46,79,0.18)] border border-[#171613]/10 bg-white/40">
                <Image
                  src="/products/nymbo/elia-hero-approved.png"
                  alt="Official NYMBO character Elia holding smartphone displaying the NYMBO dashboard"
                  width={1536}
                  height={1024}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 640px"
                  className="w-full h-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.01]"
                  priority
                />
              </div>

              {/* Artwork Meta Caption */}
              <div className="mt-2.5 flex items-center justify-between px-2 text-[11px] font-mono text-[#171613]/55">
                <span>Elia · Official NYMBO companion</span>
                <span>Dashboard sync</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ── SECTION C: PRODUCT EXPLANATION (EDITORIAL CAPABILITIES) ── */}
      <section className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-14 sm:py-24 border-t border-[#171613]/8">
        <div className="max-w-2xl text-left">
          <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-[#3C5B4E]">
            Core Capabilities
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#171613] tracking-tight mt-1 mb-3">
            Designed for the rhythm of shared household life.
          </h2>
          <p className="text-sm sm:text-base text-[#171613]/75 leading-relaxed">
            NYMBO is a calm, dependable companion for the commitments that matter—keeping everyone aligned without reminder fatigue or disjointed notes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-10">
          {NYMBO_CORE_CAPABILITIES.map((cap, idx) => {
            const IconComponent = cap.icon;
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl sm:rounded-3xl bg-white/70 hover:bg-white border border-[#171613]/8 hover:border-[#4A2E4F]/25 shadow-[0_4px_16px_rgba(23,22,19,0.03)] hover:shadow-[0_16px_36px_-8px_rgba(74,46,79,0.10)] transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#4A2E4F]/8 text-[#4A2E4F] flex items-center justify-center transition-colors group-hover:bg-[#4A2E4F] group-hover:text-[#F7F3E8]">
                      <IconComponent size={20} />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider font-semibold text-[#3C5B4E] bg-[#3C5B4E]/8 px-2.5 py-0.5 rounded-full">
                      {cap.tag}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#171613] tracking-tight mb-2 group-hover:text-[#4A2E4F] transition-colors">
                    {cap.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#171613]/75 leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── SECTION D: FREQUENTLY ASKED QUESTIONS ── */}
      <section className="relative z-20 w-full max-w-4xl mx-auto px-4 sm:px-8 py-12 sm:py-20 border-t border-[#171613]/8">
        <PlayStoreFaq variant="teaser" />
      </section>

      {/* ── SECTION E: FOOTER ── */}
      <footer className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-10 border-t border-[#171613]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#171613]/60">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
          <span>© 2026 Aformix. All rights reserved.</span>
          <span className="hidden sm:inline text-[#171613]/25">·</span>
          <span className="text-[11px] text-[#171613]/45">NYMBO · Android Pre-release</span>
        </div>
        <div className="flex items-center gap-5">
          <Link
            href="/products"
            className="text-[#171613]/70 hover:text-[#4A2E4F] transition-colors"
          >
            Products
          </Link>
          <Link
            href="/nymbo/privacy-policy"
            className="text-[#4A2E4F] hover:text-[#3C5B4E] underline underline-offset-4 transition-colors font-semibold"
          >
            Privacy Policy
          </Link>
        </div>
      </footer>

      {/* ── CONCEPT ILLUSTRATION LIGHTBOX MODAL ── */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#171613]/80 backdrop-blur-md animate-fade-in"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative max-w-sm sm:max-w-md w-full max-h-[92vh] flex flex-col items-center bg-[#FAF7F0] border border-[#171613]/15 rounded-3xl p-4 sm:p-5 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between w-full mb-3 px-1">
              <span className="text-xs font-mono uppercase tracking-wider text-[#B5654A] font-bold">
                NYMBO · Concept Artwork
              </span>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-[#171613]/70 hover:text-[#171613] hover:bg-[#171613]/8 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-black/5 shadow-inner border border-[#171613]/10">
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
              <p className="text-xs font-bold text-[#171613]">
                Elia — Everyday Household Harmony
              </p>
              <p className="text-[11px] text-[#171613]/60 font-mono mt-0.5">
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
