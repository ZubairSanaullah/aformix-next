'use client';

import React from 'react';
import { CheckCircle } from 'lucide-react';
import { NYMBO_VERIFIED_SPECS } from '@/constants/nymboListingData';

export default function PlayStoreTechSpecs() {
  return (
    <section className="w-full my-8" aria-labelledby="release-info-heading">
      {/* What's New Block */}
      <div className="mb-6">
        <h2
          id="release-info-heading"
          className="text-lg sm:text-xl font-bold text-[#171613] dark:text-[#F7F3E8] tracking-tight mb-2"
        >
          What&apos;s new
        </h2>
        <div className="p-4 sm:p-5 rounded-2xl border border-[#171613]/10 dark:border-[#F7F3E8]/12 bg-[#4A2E4F]/5 dark:bg-[#4A2E4F]/15">
          <div className="flex flex-wrap items-center justify-between gap-1 mb-2">
            <span className="text-xs font-mono font-bold text-[#4A2E4F] dark:text-[#E8BDDF]">
              Pre-release Milestone Notes
            </span>
            <span className="text-[11px] font-mono text-[#171613]/60 dark:text-[#F7F3E8]/60">
              Target Release: November 2026
            </span>
          </div>
          <ul className="space-y-1.5 text-xs sm:text-sm text-[#171613]/80 dark:text-[#F7F3E8]/80 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-[#3C5B4E] dark:text-[#9EC4AF] font-bold">•</span>
              <span>Initial public preview of NYMBO household commitments architecture.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#3C5B4E] dark:text-[#9EC4AF] font-bold">•</span>
              <span>All-day calendar invitation sync for public launch on Wednesday, 4 November 2026.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#3C5B4E] dark:text-[#9EC4AF] font-bold">•</span>
              <span>Private beta onboarding queue for early households opening Monday, 2 November 2026.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* App Info / Technical Specifications Table */}
      <div>
        <h3 className="text-base sm:text-lg font-bold text-[#171613] dark:text-[#F7F3E8] tracking-tight mb-3">
          App info & verified specifications
        </h3>
        <div className="rounded-2xl border border-[#171613]/10 dark:border-[#F7F3E8]/12 bg-white/60 dark:bg-[#1A181F]/70 overflow-hidden divide-y divide-[#171613]/10 dark:divide-[#F7F3E8]/10 text-xs sm:text-sm">
          {NYMBO_VERIFIED_SPECS.map((spec, idx) => (
            <div
              key={idx}
              className="flex flex-col sm:flex-row sm:items-center justify-between px-4 py-3 gap-1 sm:gap-4 hover:bg-[#171613]/[0.02] dark:hover:bg-white/[0.02] transition-colors"
            >
              <span className="text-[#171613]/60 dark:text-[#F7F3E8]/60 font-medium">
                {spec.label}
              </span>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-[#171613] dark:text-[#F7F3E8]">
                  {spec.value}
                </span>
                {spec.verified && (
                  <CheckCircle size={13} className="text-[#3C5B4E] dark:text-[#9EC4AF] shrink-0" aria-label="Verified specification" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
