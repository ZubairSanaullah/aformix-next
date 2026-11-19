'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Share2,
  Smartphone,
  Check,
  Download,
} from 'lucide-react';
import { toast } from 'sonner';
import { NYMBO_IDENTITY } from '@/constants/nymboListingData';
import { trackEvent } from '@/lib/analytics';

export default function PlayStoreHeader() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: 'NYMBO — Household Commitments App for Android',
      text: 'NYMBO brings recurring bills, renewals, important dates, and shared routines into one calm place.',
      url: typeof window !== 'undefined' ? window.location.href : 'https://www.aformix.com/nymbo',
    };

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share(shareData);
        trackEvent('share', { method: 'web_share', product: 'nymbo' });
      } catch (err: unknown) {
        if ((err as Error)?.name !== 'AbortError') {
          copyToClipboard(shareData.url);
        }
      }
    } else {
      copyToClipboard(shareData.url);
    }
  };

  const copyToClipboard = (url: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(url).then(() => {
        setCopied(true);
        toast.success('Link copied to clipboard');
        setTimeout(() => setCopied(false), 2500);
      });
    }
  };

  return (
    <header className="relative w-full pb-8 pt-2" aria-labelledby="app-title-heading">
      <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 sm:gap-8">
        {/* App Icon (112x112 Squircle with gentle shadow) */}
        <div className="shrink-0 relative">
          <div className="relative w-20 h-20 sm:w-28 sm:h-28 rounded-[22px] sm:rounded-[28px] overflow-hidden shadow-[0_12px_36px_rgba(74,46,79,0.2)] border border-[#171613]/10 bg-white">
            <Image
              src="/products/nymbo.png"
              alt="NYMBO official app icon"
              width={112}
              height={112}
              className="w-full h-full object-cover pointer-events-none"
              priority
            />
          </div>
        </div>

        {/* Identity Details */}
        <div className="flex-1 min-w-0 w-full">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#4A2E4F]/10 text-[#4A2E4F] border border-[#4A2E4F]/30 font-bold">
              {NYMBO_IDENTITY.statusLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#3C5B4E]/10 border border-[#3C5B4E]/25 text-[10px] sm:text-xs font-mono font-bold text-[#3C5B4E] uppercase tracking-wider">
              Private beta · First cohort of 10 Android testers
            </span>
          </div>

          <h1
            id="app-title-heading"
            className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-[#171613] tracking-tight leading-tight mb-1"
          >
            {NYMBO_IDENTITY.name}: Household & Routine
          </h1>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium mb-3">
            <Link
              href="/about"
              className="text-[#3C5B4E] hover:underline font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E] rounded"
            >
              <span>{NYMBO_IDENTITY.developer}</span>
            </Link>
            <span className="text-[#171613]/40">•</span>
            <span className="text-[#171613]/70">House & Home</span>
            <span className="text-[#171613]/40">•</span>
            <span className="text-[#171613]/70">Productivity</span>
          </div>

          <p className="text-xs sm:text-base text-[#171613]/85 max-w-2xl leading-relaxed mb-5 sm:mb-6 mx-auto sm:mx-0">
            {NYMBO_IDENTITY.tagline}
          </p>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            {/* Primary Apply CTA Link */}
            <Link
              href="/nymbo/beta"
              data-cta="nymbo-reveal-apply-hero"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#4A2E4F] px-6 sm:px-7 py-2.5 sm:py-3 text-sm font-semibold text-[#F7F3E8] shadow-sm hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E] focus-visible:ring-offset-2"
            >
              Apply for the beta
            </Link>

            {/* Direct APK Download (Disabled Non-Link Element) */}
            <div
              className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold bg-[#171613]/5 text-[#171613]/60 border border-[#171613]/10 select-none cursor-not-allowed opacity-80 text-center"
              title="Official Android APK release is Syncing Soon"
              aria-label="Direct APK download Syncing Soon for Android (Disabled)"
              aria-disabled="true"
            >
              <Download size={16} className="opacity-50 shrink-0" />
              <span>APK Syncing Soon</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#3C5B4E]/15 text-[#3C5B4E] font-bold shrink-0">
                Pre-release
              </span>
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-mono font-bold bg-white hover:bg-[#F7F3E8] text-[#171613] border border-[#171613]/10 shadow-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E] focus-visible:ring-offset-2"
              aria-label="Share NYMBO app listing"
            >
              {copied ? <Check size={14} className="text-[#3C5B4E] shrink-0" /> : <Share2 size={14} className="shrink-0" />}
              <span>{copied ? 'Copied Link' : 'Share'}</span>
            </button>
          </div>

          {/* Device Compatibility Notice */}
          <div className="mt-3.5 sm:mt-4 flex items-center justify-center sm:justify-start gap-2 text-xs font-mono text-[#3C5B4E]">
            <Smartphone size={14} />
            <span>Target Platform: Android (In Development)</span>
          </div>
        </div>
      </div>
    </header>
  );
}
