'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import PlayStoreHeader from './nymbo-listing/PlayStoreHeader';
import PlayStoreStatsBar from './nymbo-listing/PlayStoreStatsBar';
import PlayStoreMediaGallery from './nymbo-listing/PlayStoreMediaGallery';
import PlayStoreAboutApp from './nymbo-listing/PlayStoreAboutApp';
import PlayStoreTechSpecs from './nymbo-listing/PlayStoreTechSpecs';
import PlayStoreDataSafety from './nymbo-listing/PlayStoreDataSafety';
import PlayStoreReviewsEmptyState from './nymbo-listing/PlayStoreReviewsEmptyState';
import PlayStoreFaq from './nymbo-listing/PlayStoreFaq';
import PlayStoreSupportContact from './nymbo-listing/PlayStoreSupportContact';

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
      className="relative w-full min-h-screen font-['Outfit',var(--font-outfit),sans-serif] bg-[#FBF8F1] dark:bg-[#121115] text-[#171613] dark:text-[#F7F3E8] transition-colors duration-300"
    >
      {/* Main Listing Viewport */}
      <div
        id="product-detail-page"
        className={`relative overflow-hidden ${standalone ? 'pt-8 sm:pt-12' : 'pt-24 sm:pt-28 md:pt-32'} pb-16`}
      >
        {/* Subtle architectural background grid */}
        <div className="product-page-grid opacity-20 dark:opacity-10" aria-hidden="true" />

        {/* Brand Ambient Glows (NYMBO Plum, Forest Sage, and Warm Copper) */}
        <div
          className="product-ambient-glow top-20 -right-20 w-[500px] h-[400px] bg-[#4A2E4F]/15 dark:bg-[#4A2E4F]/25"
          aria-hidden="true"
        />
        <div
          className="product-ambient-glow top-1/2 -left-24 w-[460px] h-[380px] bg-[#3C5B4E]/12 dark:bg-[#3C5B4E]/20"
          aria-hidden="true"
        />
        <div
          className="product-ambient-glow bottom-24 right-1/4 w-[380px] h-[320px] bg-[#B5654A]/10 dark:bg-[#B5654A]/15"
          aria-hidden="true"
        />

        {/* ── TOP NAV DOCK ── */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 mb-5 sm:mb-8 relative z-10 flex items-center justify-between gap-3">
          <Link
            href="/products"
            className="product-back-link group !border-[#4A2E4F]/20 hover:!border-[#4A2E4F] hover:!text-[#4A2E4F] dark:hover:!text-[#E8BDDF] !px-3 !py-1.5 sm:!px-4 sm:!py-2 text-[11px] sm:text-xs shrink-0"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to Products</span>
          </Link>

          <span className="nymbo-parent-endorsement !text-[#B5654A] font-mono tracking-[0.2em] sm:tracking-[0.22em] text-[10px] sm:text-xs font-bold uppercase text-right">
            An Aformix Product
          </span>
        </div>

        {/* ── MAIN PLAY STORE CONTAINER ── */}
        <main className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
          <div className="p-4 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-white/70 dark:bg-[#18161D]/80 border border-[#171613]/10 dark:border-white/10 shadow-2xl backdrop-blur-sm">
            {/* 1. App Identity Header */}
            <PlayStoreHeader />

            {/* 2. Honest Statistics Bar */}
            <PlayStoreStatsBar />

            {/* 3. Media Gallery Foundation */}
            <PlayStoreMediaGallery />

            {/* 4. About NYMBO & Verified Planned Features */}
            <PlayStoreAboutApp />

            {/* 5. What's New & Technical Specifications */}
            <PlayStoreTechSpecs />

            {/* 6. Data Safety & Privacy Disclosures */}
            <PlayStoreDataSafety />

            {/* 7. Ratings & Reviews (Honest Pre-release State) */}
            <PlayStoreReviewsEmptyState />

            {/* 8. Frequently Asked Questions */}
            <PlayStoreFaq />

            {/* 9. Developer Contact & Support */}
            <PlayStoreSupportContact />
          </div>
        </main>
      </div>
    </div>
  );
}
