'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  CalendarPlus,
  Share2,
  Smartphone,
  Check,
  Download,
} from 'lucide-react';
import { toast } from 'sonner';
import { NYMBO_IDENTITY } from '@/constants/nymboListingData';
import { trackEvent } from '@/lib/analytics';
import { trackPostHogEvent, POSTHOG_EVENTS } from '@/lib/analytics/events';

interface PlayStoreHeaderProps {
  onCalendarDownload?: () => void;
}

export default function PlayStoreHeader({ onCalendarDownload }: PlayStoreHeaderProps) {
  const [copied, setCopied] = useState(false);

  const handleCalendarClick = () => {
    try {
      trackEvent('cta_click', {
        cta_name: 'add_launch_date_to_calendar',
        product: 'nymbo',
        location: 'playstore_header',
      });
      trackPostHogEvent(POSTHOG_EVENTS.CTA_CLICKED, {
        cta_name: 'add_launch_date_to_calendar',
        location: 'playstore_header',
        page: '/nymbo',
        destination: '/products/nymbo/nymbo-launch.ics',
      });
    } catch {
      // Non-blocking telemetry
    }
    if (onCalendarDownload) onCalendarDownload();
  };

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
        {/* App Icon (Play Store 112x112 Squircle with gentle shadow) */}
        <div className="shrink-0 relative">
          <div className="relative w-20 h-20 sm:w-28 sm:h-28 rounded-[22px] sm:rounded-[28px] overflow-hidden shadow-[0_12px_36px_rgba(74,46,79,0.35)] ring-1 ring-black/10 dark:ring-white/15 bg-gradient-to-br from-white/10 to-transparent">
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
            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#4A2E4F]/10 dark:bg-[#4A2E4F]/25 text-[#4A2E4F] dark:text-[#E8BDDF] border border-[#4A2E4F]/30 font-bold">
              {NYMBO_IDENTITY.statusLabel}
            </span>
            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#3C5B4E]/10 dark:bg-[#3C5B4E]/25 text-[#3C5B4E] dark:text-[#9EC4AF] border border-[#3C5B4E]/30 font-bold">
              Private Beta: 2 Nov
            </span>
          </div>

          <h1
            id="app-title-heading"
            className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-[#171613] dark:text-[#F7F3E8] tracking-tight leading-tight mb-1"
          >
            {NYMBO_IDENTITY.name}: Household & Routine
          </h1>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium mb-3">
            <Link
              href="/about"
              className="text-[#3C5B4E] dark:text-[#9EC4AF] hover:underline font-bold"
            >
              <span>{NYMBO_IDENTITY.developer}</span>
            </Link>
            <span className="text-[#171613]/40 dark:text-[#F7F3E8]/40">•</span>
            <span className="text-[#171613]/70 dark:text-[#F7F3E8]/70">House & Home</span>
            <span className="text-[#171613]/40 dark:text-[#F7F3E8]/40">•</span>
            <span className="text-[#171613]/70 dark:text-[#F7F3E8]/70">Productivity</span>
          </div>

          <p className="text-xs sm:text-base text-[#171613]/80 dark:text-[#F7F3E8]/80 max-w-2xl leading-relaxed mb-5 sm:mb-6 mx-auto sm:mx-0">
            {NYMBO_IDENTITY.tagline}
          </p>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            {/* Direct APK Download (Truthful Pre-release State) */}
            <div
              className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold bg-[#171613]/5 dark:bg-white/10 text-[#171613]/60 dark:text-[#F7F3E8]/60 border border-[#171613]/10 dark:border-white/10 select-none cursor-default text-center"
              title="Official Android APK release is scheduled for Wednesday, 4 November 2026"
              aria-label="Direct APK download coming soon for Android on 4 November 2026"
            >
              <Download size={16} className="opacity-50 shrink-0" />
              <span>APK Coming Soon</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#3C5B4E]/15 text-[#3C5B4E] dark:text-[#9EC4AF] font-bold shrink-0">
                4 Nov
              </span>
            </div>

            <a
              href="/products/nymbo/nymbo-launch.ics"
              download="nymbo-launch.ics"
              onClick={handleCalendarClick}
              className="nymbo-btn-calendar !py-2.5 sm:!py-3 !px-5 sm:!px-6 text-xs sm:text-sm font-bold shadow-lg hover:shadow-xl group text-center"
              aria-label="Add NYMBO public launch date to calendar (Wednesday, 4 November 2026)"
            >
              <CalendarPlus size={16} className="shrink-0 transition-transform group-hover:scale-110" />
              <span>Add to calendar</span>
            </a>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-mono font-bold bg-[#171613]/5 dark:bg-white/10 hover:bg-[#171613]/10 dark:hover:bg-white/15 text-[#171613] dark:text-[#F7F3E8] border border-[#171613]/10 dark:border-white/15 transition-colors cursor-pointer"
              aria-label="Share NYMBO app listing"
            >
              {copied ? <Check size={14} className="text-emerald-500 shrink-0" /> : <Share2 size={14} className="shrink-0" />}
              <span>{copied ? 'Copied Link' : 'Share'}</span>
            </button>
          </div>

          {/* Device Compatibility Notice */}
          <div className="mt-3.5 sm:mt-4 flex items-center justify-center sm:justify-start gap-2 text-xs font-mono text-[#3C5B4E] dark:text-[#9EC4AF]">
            <Smartphone size={14} />
            <span>Target Platform: Android (In Development)</span>
          </div>
        </div>
      </div>
    </header>
  );
}
