'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Download } from 'lucide-react';
import PlayStoreHeader from './nymbo-listing/PlayStoreHeader';
import PlayStoreStatsBar from './nymbo-listing/PlayStoreStatsBar';
import PlayStoreMediaGallery from './nymbo-listing/PlayStoreMediaGallery';
import PlayStoreAboutApp from './nymbo-listing/PlayStoreAboutApp';
import PlayStorePricing from './nymbo-listing/PlayStorePricing';
import PlayStoreTechSpecs from './nymbo-listing/PlayStoreTechSpecs';
import PlayStoreDataSafety from './nymbo-listing/PlayStoreDataSafety';
import PlayStoreReviewsEmptyState from './nymbo-listing/PlayStoreReviewsEmptyState';
import PlayStoreFaq from './nymbo-listing/PlayStoreFaq';
import PlayStoreSupportContact from './nymbo-listing/PlayStoreSupportContact';
import { openCookieConsent } from '@/lib/consent';

interface NymboFullLaunchExperienceProps {
  standalone?: boolean;
}

export default function NymboFullLaunchExperience({
  standalone = false,
}: NymboFullLaunchExperienceProps = {}) {
  return (
    <div
      id="nymbo-launch-page"
      data-brand="nymbo"
      style={{ colorScheme: 'light' }}
      className="relative w-full min-h-screen bg-[#F7F3E8] text-[#171613] font-sans overflow-x-clip"
    >
      {/* Main Listing Viewport */}
      <div
        id="product-detail-page"
        className={`relative ${standalone ? 'pt-6 sm:pt-10' : 'pt-20 sm:pt-24 md:pt-28'} pb-12`}
      >
        {/* ── TOP NAV DOCK ── */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 mb-5 sm:mb-8 relative z-10 flex items-center justify-between gap-3">
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/70 hover:bg-white text-[#171613]/80 hover:text-[#171613] border border-[#171613]/10 hover:border-[#4A2E4F]/30 text-xs font-medium transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E] focus-visible:ring-offset-2"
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
        </div>

        {/* ── MAIN PLAY STORE CONTAINER ── */}
        <main className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 relative z-10 space-y-6 sm:space-y-8">
          <div className="p-4 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-white/70 border border-[#171613]/10 shadow-sm">
            {/* 1. App Identity Header */}
            <PlayStoreHeader />

            {/* 2. Honest Statistics Bar */}
            <PlayStoreStatsBar />

            {/* 3. Media Gallery */}
            <PlayStoreMediaGallery />

            {/* 4. About NYMBO & Features */}
            <PlayStoreAboutApp />

            {/* 5. Plans and Pricing */}
            <PlayStorePricing />

            {/* 6. What's New & Technical Specifications */}
            <PlayStoreTechSpecs />

            {/* 7. Data Safety & Privacy Disclosures */}
            <PlayStoreDataSafety />

            {/* 8. Ratings & Reviews (Real DB Reviews) */}
            <PlayStoreReviewsEmptyState />

            {/* 9. Frequently Asked Questions */}
            <PlayStoreFaq />

            {/* 10. Developer Contact & Support */}
            <PlayStoreSupportContact />
          </div>

          {/* ── CLOSING DOWNLOAD BAND ── */}
          <section className="relative w-full rounded-2xl sm:rounded-3xl bg-white/70 border border-[#171613]/10 p-6 sm:p-10 md:p-12 text-center shadow-sm">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-[#171613] mb-3 text-balance">
              Get NYMBO for Android
            </h2>
            <p className="text-xs sm:text-sm text-[#171613]/70 max-w-xl mx-auto mb-6 leading-relaxed">
              Public beta APK coming soon. The APK download will be enabled here as soon as the build is ready.
            </p>
            <div className="flex flex-col items-center justify-center gap-3">
              <button
                type="button"
                disabled
                aria-disabled="true"
                data-cta="nymbo-download-beta-apk-band"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#4A2E4F]/55 px-7 py-3 text-sm font-semibold text-[#F7F3E8] shadow-sm cursor-not-allowed select-none"
              >
                <Download size={16} className="shrink-0" aria-hidden="true" />
                <span>Download Beta APK</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#F7F3E8]/20 text-[#F7F3E8] font-bold shrink-0">
                  Coming soon
                </span>
              </button>
              <p className="text-xs text-[#171613]/75 max-w-md leading-relaxed">
                This is a beta version. It may have bugs, crash or lose data. Please don&apos;t keep your only copy of important files in it.
              </p>
            </div>
          </section>
        </main>
      </div>

      {/* ── FOOTER ── */}
      <footer className="relative z-20 w-full max-w-5xl mx-auto px-4 sm:px-6 md:px-8 py-8 border-t border-[#171613]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#171613]/70">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
          <span>© 2026 Aformix. All rights reserved.</span>
          <span className="hidden sm:inline text-[#171613]/40">·</span>
          <span>NYMBO · Public beta APK coming soon</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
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
          <a
            href="mailto:hello@aformix.com"
            className="text-[#171613]/70 hover:text-[#4A2E4F] transition-colors"
          >
            hello@aformix.com
          </a>
          <button
            type="button"
            onClick={openCookieConsent}
            className="text-[#171613]/70 hover:text-[#4A2E4F] transition-colors cursor-pointer bg-transparent border-0 p-0 font-inherit"
          >
            Cookie settings
          </button>
        </div>
      </footer>
    </div>
  );
}
