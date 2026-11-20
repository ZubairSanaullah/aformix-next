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
          className="text-lg sm:text-xl font-bold text-[#171613] tracking-tight mb-2"
        >
          What&apos;s new
        </h2>
        <div className="p-4 sm:p-5 rounded-2xl border border-[#171613]/10 bg-[#4A2E4F]/5">
          <div className="flex flex-wrap items-center justify-between gap-1 mb-2">
            <span className="text-xs font-mono font-bold text-[#4A2E4F]">
              Pre-release Milestone Notes
            </span>
            <span className="text-[11px] font-mono text-[#171613]/70">
              Target Release: Syncing Soon
            </span>
          </div>
          <ul className="space-y-1.5 text-xs sm:text-sm text-[#171613]/85 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-[#3C5B4E] font-bold">•</span>
              <span>Applications are open for a first private beta cohort of 10 Android testers.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#3C5B4E] font-bold">•</span>
              <span>Direct Android package (APK) release in active preparation (Syncing Soon).</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#3C5B4E] font-bold">•</span>
              <span>Early household testing and release verification in progress.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* App Info / Technical Specifications Table */}
      <div>
        <h3 className="text-base sm:text-lg font-bold text-[#171613] tracking-tight mb-3">
          App info & verified specifications
        </h3>
        <div className="rounded-2xl border border-[#171613]/10 bg-white/70 overflow-hidden divide-y divide-[#171613]/10 text-xs sm:text-sm">
          {NYMBO_VERIFIED_SPECS.map((spec, idx) => (
            <div
              key={idx}
              className="flex flex-col sm:flex-row sm:items-center justify-between px-4 py-3 gap-1 sm:gap-4 hover:bg-[#171613]/[0.02] transition-colors"
            >
              <span className="text-[#171613]/70 font-medium">
                {spec.label}
              </span>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-[#171613]">
                  {spec.value}
                </span>
                {spec.verified && (
                  <CheckCircle size={13} className="text-[#3C5B4E] shrink-0" aria-label="Verified specification" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
