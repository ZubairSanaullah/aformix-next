'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import { useDevPreview } from './useDevPreview';
import NymboFullLaunchExperience from './NymboFullLaunchExperience';
import PlayStoreFaq from './nymbo-listing/PlayStoreFaq';
import {
  DoodleUnderline,
  DoodleSprig,
  DoodleHouse,
} from '@/components/nymbo-beta/BetaDoodles';
import { NYMBO_BETA_CONTENT } from '@/constants/nymboBetaContent';
import { openCookieConsent } from '@/lib/consent';

interface NymboTeaserExperienceProps {
  enableReveal?: boolean;
}

export default function NymboTeaserExperience({
  enableReveal = true,
}: NymboTeaserExperienceProps = {}) {
  const [isPreviewActive, togglePreview] = useDevPreview(enableReveal);
  const { capabilities } = NYMBO_BETA_CONTENT;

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
          {/* Left Column: Product Value Proposition */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold tracking-wide uppercase bg-white/80 border border-[#3C5B4E]/30 text-[#3C5B4E] mb-4 sm:mb-5 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#3C5B4E] animate-pulse" />
              <span>Private beta · First cohort of 10 Android testers</span>
            </div>

            {/* Brand H1 Headline with Doodle Underline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] text-[#171613] mb-4 sm:mb-6 text-balance">
              <span className="sr-only">NYMBO — </span>
              <span className="relative inline-block">
                Your household, in sync.
                <DoodleUnderline className="pointer-events-none absolute -bottom-2 left-0 h-[10px] w-full text-[#B5654A] opacity-90 select-none" />
              </span>
            </h1>

            {/* Supporting Paragraph */}
            <p className="text-base sm:text-lg lg:text-xl font-normal leading-relaxed text-[#171613]/80 max-w-xl mb-4 sm:mb-6">
              NYMBO helps households organise shared tasks, bills and payments, recurring commitments and renewals, reminders, household members, and documents in one place.
            </p>

            {/* Availability Line */}
            <p className="text-xs sm:text-sm text-[#171613]/70 font-mono leading-relaxed max-w-xl mb-6 sm:mb-8">
              Applications are reviewed manually. Selected testers receive the Android test build through restricted Google Drive access. There is no public release date yet.
            </p>

            {/* Action Dock: Apply for the beta CTA Link */}
            <div className="flex items-center w-full sm:w-auto">
              <Link
                href="/nymbo/beta"
                data-cta="nymbo-teaser-apply-hero"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#4A2E4F] px-7 py-3 text-sm sm:text-base font-semibold text-[#F7F3E8] shadow-sm hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E] focus-visible:ring-offset-2"
              >
                Apply for the beta
              </Link>
            </div>
          </div>

          {/* Right Column: Approved Hero Artwork with Elia */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-end w-full">
            <div className="relative w-full max-w-[280px] sm:max-w-[480px]">
              <div className="relative rounded-3xl overflow-hidden shadow-md border border-[#171613]/10 bg-white/40 aspect-[1536/1024]">
                <Image
                  src="/products/nymbo/elia-hero-approved.png"
                  alt="Official NYMBO character Elia holding smartphone displaying the NYMBO dashboard"
                  width={1536}
                  height={1024}
                  sizes="(max-width: 640px) 280px, (max-width: 1024px) 480px, 480px"
                  className="w-full h-full object-contain"
                  priority
                />
              </div>

              {/* Artwork Meta Caption */}
              <div className="mt-2.5 px-2 text-[11px] font-mono text-[#171613]/55 text-center sm:text-left">
                <span>Elia · Official NYMBO companion</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ── SECTION C: PRODUCT CAPABILITIES ── */}
      <section className="relative z-20 w-full max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 py-14 sm:py-24 border-t border-[#171613]/8">
        <div className="relative">
          <DoodleSprig className="pointer-events-none absolute right-0 top-0 hidden h-[100px] w-[57px] text-[#3C5B4E] opacity-80 select-none lg:block" />

          <div className="max-w-2xl text-left pr-20 lg:pr-24">
            <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-[#3C5B4E]">
              Core Capabilities
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#171613] tracking-tight mt-1 mb-3 text-balance">
              Designed for the rhythm of shared household life.
            </h2>
            <p className="text-sm sm:text-base text-[#171613]/75 leading-relaxed">
              NYMBO is a calm, dependable companion for the commitments that matter—keeping everyone aligned without reminder fatigue or disjointed notes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-10">
            {capabilities.items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-start rounded-2xl sm:rounded-3xl border border-[#171613]/8 bg-white/70 p-6 sm:p-7 shadow-sm transition-colors hover:border-[#4A2E4F]/30 hover:bg-white/90"
              >
                {/* 56px Icon Container */}
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#F7F3E8] border border-[#171613]/8 p-2.5 shrink-0">
                  <div
                    aria-hidden="true"
                    className="h-full w-full bg-contain bg-center bg-no-repeat"
                    style={{ backgroundImage: `url(${item.iconSrc})` }}
                  />
                </div>

                {/* Card Title (<h3>) */}
                <h3 className="mt-4 text-lg font-bold tracking-tight text-[#171613]">
                  {item.title}
                </h3>

                {/* Short Line (14px minimum, at least 70% near-black) */}
                <p className="mt-2 text-sm leading-relaxed text-[#171613]/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION D: FREQUENTLY ASKED QUESTIONS ── */}
      <section className="relative z-20 w-full max-w-4xl mx-auto px-4 sm:px-8 py-12 sm:py-20 border-t border-[#171613]/8">
        <PlayStoreFaq variant="teaser" />
      </section>

      {/* ── SECTION E: CLOSING BAND ── */}
      <section className="relative z-20 w-full max-w-4xl mx-auto px-4 sm:px-8 py-12 sm:py-16 border-t border-[#171613]/8 text-center">
        <DoodleHouse className="pointer-events-none mx-auto mb-3 block h-12 w-12 text-[#4A2E4F] opacity-90 select-none" />
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#171613] tracking-tight text-balance">
          Want to try NYMBO before public release?
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#171613]/75 max-w-xl mx-auto leading-relaxed">
          We are inviting a first cohort of 10 Android testers. Applications are reviewed manually, and applying does not guarantee acceptance.
        </p>
        <div className="mt-6 flex justify-center">
          <Link
            href="/nymbo/beta"
            data-cta="nymbo-teaser-apply-band"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#4A2E4F] px-7 py-3 text-sm font-semibold text-[#F7F3E8] shadow-sm hover:opacity-95 transition-opacity motion-safe:transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E] focus-visible:ring-offset-2"
          >
            Apply for the beta
          </Link>
        </div>
      </section>

      {/* ── SECTION F: FOOTER ── */}
      <footer className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-10 border-t border-[#171613]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#171613]/70">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left text-xs text-[#171613]/70">
          <span>© 2026 Aformix. All rights reserved.</span>
          <span className="hidden sm:inline text-[#171613]/40">·</span>
          <span className="text-xs text-[#171613]/70">NYMBO · Android private beta</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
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
          <Link
            href="/nymbo/terms"
            className="text-[#4A2E4F] hover:text-[#3C5B4E] underline underline-offset-4 transition-colors font-semibold"
          >
            Terms of Service
          </Link>
          <Link
            href="/nymbo/refund-policy"
            className="text-[#4A2E4F] hover:text-[#3C5B4E] underline underline-offset-4 transition-colors font-semibold"
          >
            Refund Policy
          </Link>
          <button
            type="button"
            onClick={openCookieConsent}
            className="text-[#171613]/70 hover:text-[#4A2E4F] transition-colors cursor-pointer bg-transparent border-0 p-0 font-inherit"
          >
            Cookie settings
          </button>
        </div>
      </footer>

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
