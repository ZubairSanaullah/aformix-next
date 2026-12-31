'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Globe,
  Mail,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Building,
} from 'lucide-react';
import { NYMBO_IDENTITY } from '@/constants/nymboListingData';

export default function PlayStoreSupportContact() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <section className="w-full my-8" aria-labelledby="support-contact-heading">
      <div className="flex items-center justify-between mb-4">
        <h2
          id="support-contact-heading"
          className="text-lg sm:text-xl font-bold text-[#171613] tracking-tight"
        >
          Developer contact
        </h2>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#4A2E4F] hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E] rounded"
          aria-expanded={isOpen}
        >
          <span>{isOpen ? 'Collapse' : 'Expand'}</span>
          {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>

      {isOpen && (
        <div className="rounded-2xl border border-[#171613]/10 bg-white/70 divide-y divide-[#171613]/10 overflow-hidden shadow-sm text-xs sm:text-sm">
          {/* Website */}
          <a
            href={NYMBO_IDENTITY.developerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-wrap items-center justify-between px-4 sm:px-5 py-3 sm:py-3.5 gap-2 hover:bg-[#171613]/[0.02] transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E]"
          >
            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              <Globe size={16} className="text-[#3C5B4E] shrink-0" />
              <span className="text-[#171613]/70 font-medium">Website</span>
            </div>
            <div className="flex items-center gap-1 font-mono font-bold text-[#171613] group-hover:text-[#3C5B4E]">
              <span>www.aformix.com</span>
              <ExternalLink size={12} className="shrink-0" />
            </div>
          </a>

          {/* Privacy & Inquiries Email */}
          <a
            href="mailto:contact@aformix.com"
            className="flex flex-wrap items-center justify-between px-4 sm:px-5 py-3 sm:py-3.5 gap-2 hover:bg-[#171613]/[0.02] transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E]"
          >
            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              <Mail size={16} className="text-[#3C5B4E] shrink-0" />
              <span className="text-[#171613]/70 font-medium">Privacy Contact</span>
            </div>
            <div className="flex items-center gap-1 font-mono font-bold text-[#171613] group-hover:text-[#3C5B4E]">
              <span>contact@aformix.com</span>
              <ExternalLink size={12} className="shrink-0" />
            </div>
          </a>

          {/* General Email Support */}
          <a
            href="mailto:hello@aformix.com"
            className="flex flex-wrap items-center justify-between px-4 sm:px-5 py-3 sm:py-3.5 gap-2 hover:bg-[#171613]/[0.02] transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E]"
          >
            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              <Mail size={16} className="text-[#4A2E4F] shrink-0" />
              <span className="text-[#171613]/70 font-medium">General Inquiries</span>
            </div>
            <div className="flex items-center gap-1 font-mono font-bold text-[#171613] group-hover:text-[#4A2E4F]">
              <span>hello@aformix.com</span>
              <ExternalLink size={12} className="shrink-0" />
            </div>
          </a>

          {/* Developer Brand */}
          <div className="flex flex-wrap items-center justify-between px-4 sm:px-5 py-3 sm:py-3.5 gap-2">
            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              <Building size={16} className="text-[#B5654A] shrink-0" />
              <span className="text-[#171613]/70 font-medium">Brand / Developer</span>
            </div>
            <span className="font-mono font-bold text-[#171613]">
              {NYMBO_IDENTITY.developer}
            </span>
          </div>

          {/* Privacy Policy */}
          <Link
            href="/nymbo/privacy-policy"
            className="flex flex-wrap items-center justify-between px-4 sm:px-5 py-3 sm:py-3.5 gap-2 hover:bg-[#171613]/[0.02] transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E]"
          >
            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              <ShieldCheck size={16} className="text-[#3C5B4E] shrink-0" />
              <span className="text-[#171613]/70 font-medium">Privacy Policy</span>
            </div>
            <div className="flex items-center gap-1 font-mono font-bold text-[#171613] group-hover:text-[#3C5B4E]">
              <span>Read NYMBO Policy</span>
              <ExternalLink size={12} className="shrink-0" />
            </div>
          </Link>

          {/* Terms of Service */}
          <Link
            href="/nymbo/terms"
            className="flex flex-wrap items-center justify-between px-4 sm:px-5 py-3 sm:py-3.5 gap-2 hover:bg-[#171613]/[0.02] transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E]"
          >
            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              <ShieldCheck size={16} className="text-[#4A2E4F] shrink-0" />
              <span className="text-[#171613]/70 font-medium">Terms of Service</span>
            </div>
            <div className="flex items-center gap-1 font-mono font-bold text-[#171613] group-hover:text-[#4A2E4F]">
              <span>Read NYMBO Terms</span>
              <ExternalLink size={12} className="shrink-0" />
            </div>
          </Link>

          {/* Refund Policy */}
          <Link
            href="/nymbo/refund-policy"
            className="flex flex-wrap items-center justify-between px-4 sm:px-5 py-3 sm:py-3.5 gap-2 hover:bg-[#171613]/[0.02] transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E]"
          >
            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              <ShieldCheck size={16} className="text-[#B5654A] shrink-0" />
              <span className="text-[#171613]/70 font-medium">Refund Policy</span>
            </div>
            <div className="flex items-center gap-1 font-mono font-bold text-[#171613] group-hover:text-[#B5654A]">
              <span>Read Refund Policy</span>
              <ExternalLink size={12} className="shrink-0" />
            </div>
          </Link>
        </div>
      )}
    </section>
  );
}
