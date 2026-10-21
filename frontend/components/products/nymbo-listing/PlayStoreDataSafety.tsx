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
    <section className="w-full my-8" aria-labelledby="data-safety-heading">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2
            id="data-safety-heading"
            className="text-lg sm:text-xl font-bold text-[#171613] dark:text-[#F7F3E8] tracking-tight"
          >
            Data safety
          </h2>
          <p className="text-xs text-[#171613]/60 dark:text-[#F7F3E8]/60 mt-0.5">
            Safety starts with understanding how developers collect and handle your data.
          </p>
        </div>
        <Link
          href="/privacy-policy"
          className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#3C5B4E] dark:text-[#9EC4AF] hover:underline"
        >
          <span>See privacy policy</span>
          <ExternalLink size={12} />
        </Link>
      </div>

      <div className="p-5 sm:p-6 rounded-2xl border border-[#171613]/10 dark:border-[#F7F3E8]/12 bg-white/60 dark:bg-[#1A181F]/70 shadow-sm space-y-4">
        {/* Confirmed Fact Badges */}
        <div className="space-y-3.5">
          <div className="flex items-start gap-3">
            <div className="p-1.5 rounded-lg bg-[#3C5B4E]/10 dark:bg-[#3C5B4E]/25 text-[#3C5B4E] dark:text-[#9EC4AF] shrink-0 mt-0.5">
              <ShieldCheck size={16} />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-[#171613] dark:text-[#F7F3E8]">
                Governed by Aformix Inc. Privacy Standards
              </h3>
              <p className="text-xs text-[#171613]/70 dark:text-[#F7F3E8]/70 leading-relaxed mt-0.5">
                Product development, early tester communications, and web inquiries are governed by Aformix&apos;s published privacy policy and data governance practices.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-1.5 rounded-lg bg-[#4A2E4F]/10 dark:bg-[#4A2E4F]/25 text-[#4A2E4F] dark:text-[#E8BDDF] shrink-0 mt-0.5">
              <Info size={16} />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-[#171613] dark:text-[#F7F3E8]">
                Store Data Safety Declaration Pending
              </h3>
              <p className="text-xs text-[#171613]/70 dark:text-[#F7F3E8]/70 leading-relaxed mt-0.5">
                Because the Android app is currently in development, formal Google Play Data safety disclosures detailing app permissions, data handling, and encryption practices will be registered with the production build candidate.
              </p>
            </div>
          </div>
        </div>

        {/* Footer links */}
        <div className="pt-4 border-t border-[#171613]/10 dark:border-[#F7F3E8]/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="flex items-center gap-3">
            <Link
              href="/privacy-policy"
              className="text-[#4A2E4F] dark:text-[#E8BDDF] hover:underline flex items-center gap-1 font-bold"
            >
              <FileText size={12} />
              <span>Aformix Privacy Policy</span>
            </Link>
            <span className="text-[#171613]/30 dark:text-[#F7F3E8]/30">•</span>
            <Link
              href="/terms-of-service"
              className="text-[#4A2E4F] dark:text-[#E8BDDF] hover:underline flex items-center gap-1 font-bold"
            >
              <FileText size={12} />
              <span>Terms of Service</span>
            </Link>
          </div>

          <span className="text-[#171613]/50 dark:text-[#F7F3E8]/50">
            Developer: Aformix Inc.
          </span>
        </div>
      </div>
    </section>
  );
}
