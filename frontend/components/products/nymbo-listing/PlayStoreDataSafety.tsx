'use client';

import React from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  FileText,
  ExternalLink,
  Info,
} from 'lucide-react';

export default function PlayStoreDataSafety() {
  return (
    <section className="w-full my-6 sm:my-8" aria-labelledby="data-safety-heading">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 mb-4">
        <div>
          <h2
            id="data-safety-heading"
            className="text-base sm:text-lg md:text-xl font-bold text-[#171613] tracking-tight"
          >
            Data safety
          </h2>
          <p className="text-[11px] sm:text-xs text-[#171613]/70 mt-0.5 leading-relaxed">
            Safety starts with understanding how developers collect and handle your data.
          </p>
        </div>
        <Link
          href="/nymbo/privacy-policy"
          className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#3C5B4E] hover:underline shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E] rounded"
        >
          <span>See NYMBO privacy policy</span>
          <ExternalLink size={12} />
        </Link>
      </div>

      <div className="p-4 sm:p-6 rounded-2xl border border-[#171613]/10 bg-white/70 shadow-sm space-y-4">
        {/* Confirmed Fact Badges */}
        <div className="space-y-3.5">
          <div className="flex items-start gap-3">
            <div className="p-1.5 rounded-lg bg-[#3C5B4E]/10 text-[#3C5B4E] shrink-0 mt-0.5">
              <ShieldCheck size={16} />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-[#171613]">
                Governed by Aformix Privacy Standards
              </h3>
              <p className="text-xs text-[#171613]/75 leading-relaxed mt-0.5">
                Product development, early tester communications, and web inquiries are governed by Aformix&apos;s published privacy policy and data governance practices.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-1.5 rounded-lg bg-[#4A2E4F]/10 text-[#4A2E4F] shrink-0 mt-0.5">
              <Info size={16} />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-[#171613]">
                Direct Distribution &amp; Dedicated Policy
              </h3>
              <p className="text-xs text-[#171613]/75 leading-relaxed mt-0.5">
                NYMBO is distributed directly with dedicated privacy terms covering account authentication, household data isolation, encrypted data transit, and time-limited signed attachment URLs.
              </p>
            </div>
          </div>
        </div>

        {/* Footer links */}
        <div className="pt-4 border-t border-[#171613]/10 flex flex-wrap items-center justify-between gap-2.5 text-xs font-mono">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Link
              href="/nymbo/privacy-policy"
              className="text-[#4A2E4F] hover:underline flex items-center gap-1 font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E] rounded"
            >
              <FileText size={12} />
              <span>NYMBO Privacy Policy</span>
            </Link>
            <span className="text-[#171613]/30">•</span>
            <Link
              href="/nymbo/terms"
              className="text-[#4A2E4F] hover:underline flex items-center gap-1 font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E] rounded"
            >
              <span>NYMBO Terms</span>
            </Link>
            <span className="text-[#171613]/30">•</span>
            <Link
              href="/nymbo/refund-policy"
              className="text-[#4A2E4F] hover:underline flex items-center gap-1 font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E] rounded"
            >
              <span>Refund Policy</span>
            </Link>
            <span className="text-[#171613]/30">•</span>
            <Link
              href="/privacy-policy"
              className="text-[#171613]/70 hover:underline flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E] rounded"
            >
              <span>Aformix Legal</span>
            </Link>
          </div>

          <span className="text-[#171613]/70">
            Developer: Aformix
          </span>
        </div>
      </div>
    </section>
  );
}
