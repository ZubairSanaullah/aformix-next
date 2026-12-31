'use client';

import React from 'react';
import { Check, Sparkles } from 'lucide-react';

export default function PlayStorePricing() {
  return (
    <section className="w-full my-8" aria-labelledby="pricing-heading">
      <div className="mb-4">
        <h2
          id="pricing-heading"
          className="text-base sm:text-lg md:text-xl font-bold text-[#171613] tracking-tight"
        >
          Plans and pricing
        </h2>
        <p className="text-[11px] sm:text-xs text-[#171613]/70 mt-0.5 leading-relaxed">
          Members and storage are per household.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Free Plan */}
        <div className="p-5 sm:p-6 rounded-2xl border border-[#171613]/10 bg-white/70 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="text-lg font-bold text-[#171613]">Free</h3>
              <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#3C5B4E]/10 text-[#3C5B4E] border border-[#3C5B4E]/25 font-bold">
                Public beta
              </span>
            </div>

            <div className="flex items-baseline gap-1.5 mb-4">
              <span className="text-3xl font-black text-[#171613] tracking-tight">$0</span>
            </div>

            <ul className="space-y-2.5 text-xs sm:text-sm text-[#171613]/80">
              <li className="flex items-start gap-2">
                <Check size={16} className="text-[#3C5B4E] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Up to 2 members per household</span>
              </li>
              <li className="flex items-start gap-2">
                <Check size={16} className="text-[#3C5B4E] shrink-0 mt-0.5" aria-hidden="true" />
                <span>25 MiB storage per household</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Plus Plan (coming soon) */}
        <div className="p-5 sm:p-6 rounded-2xl border border-[#4A2E4F]/25 bg-[#4A2E4F]/[0.04] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="text-lg font-bold text-[#171613] flex items-center gap-1.5">
                <Sparkles size={16} className="text-[#4A2E4F]" aria-hidden="true" />
                <span>Plus</span>
              </h3>
              <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#4A2E4F]/10 text-[#4A2E4F] border border-[#4A2E4F]/25 font-bold">
                Coming soon
              </span>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 mb-4">
              <span className="text-3xl font-black text-[#171613] tracking-tight">$3.99</span>
              <span className="text-xs sm:text-sm font-mono text-[#171613]/70">per month</span>
              <span className="text-xs sm:text-sm text-[#171613]/50">or</span>
              <span className="text-xl font-black text-[#171613] tracking-tight">$29.99</span>
              <span className="text-xs sm:text-sm font-mono text-[#171613]/70">per year</span>
            </div>

            <ul className="space-y-2.5 text-xs sm:text-sm text-[#171613]/80">
              <li className="flex items-start gap-2">
                <Check size={16} className="text-[#4A2E4F] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Up to 10 members per household</span>
              </li>
              <li className="flex items-start gap-2">
                <Check size={16} className="text-[#4A2E4F] shrink-0 mt-0.5" aria-hidden="true" />
                <span>500 MiB storage per household</span>
              </li>
              <li className="flex items-start gap-2">
                <Check size={16} className="text-[#4A2E4F] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Custom reminder times</span>
              </li>
            </ul>
          </div>

          <p className="mt-4 pt-3 border-t border-[#171613]/10 text-[11px] font-mono text-[#171613]/65">
            Coming soon. You cannot buy Plus yet.
          </p>
        </div>
      </div>
    </section>
  );
}
