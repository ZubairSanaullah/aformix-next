'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, HelpCircle, ExternalLink } from 'lucide-react';
import { NYMBO_FAQS } from '@/constants/nymboListingData';

interface PlayStoreFaqProps {
  variant?: 'listing' | 'teaser';
}

export default function PlayStoreFaq({ variant = 'listing' }: PlayStoreFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const isTeaser = variant === 'teaser';

  return (
    <section className={`w-full ${isTeaser ? 'my-0' : 'my-8'}`} aria-labelledby="faq-heading">
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 ${isTeaser ? 'text-center sm:text-left' : ''}`}>
        <div className="flex items-center gap-2.5 justify-center sm:justify-start">
          <HelpCircle
            size={22}
            className={isTeaser ? 'text-[#3C5B4E]' : 'text-[#3C5B4E] dark:text-[#9EC4AF]'}
            aria-hidden="true"
          />
          <h2
            id="faq-heading"
            className={`font-black tracking-tight ${
              isTeaser
                ? 'text-2xl sm:text-3xl text-[#171613]'
                : 'text-lg sm:text-xl font-bold text-[#171613] dark:text-[#F7F3E8]'
            }`}
          >
            Frequently Asked Questions
          </h2>
        </div>
        {isTeaser && (
          <Link
            href="/nymbo/privacy-policy"
            className="text-xs font-mono text-[#4A2E4F] hover:text-[#3C5B4E] hover:underline transition-colors inline-flex items-center gap-1.5 justify-center sm:justify-end font-semibold"
          >
            <span>Read full Privacy Policy</span>
            <ExternalLink size={12} />
          </Link>
        )}
      </div>

      <div className="space-y-3 sm:space-y-3.5">
        {NYMBO_FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          const faqId = `faq-answer-${idx}`;
          const buttonId = `faq-btn-${idx}`;

          return (
            <div
              key={idx}
              className={`rounded-2xl transition-all overflow-hidden ${
                isTeaser
                  ? 'border border-[#171613]/8 bg-white/80 hover:border-[#4A2E4F]/25 hover:bg-white shadow-[0_2px_8px_rgba(23,22,19,0.03)]'
                  : 'border border-[#171613]/10 dark:border-[#F7F3E8]/12 bg-white/60 dark:bg-[#1A181F]/70 shadow-sm'
              }`}
            >
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={faqId}
                onClick={() => toggleItem(idx)}
                className={`w-full flex items-center justify-between p-4 sm:p-5 text-left font-bold cursor-pointer gap-4 transition-colors ${
                  isTeaser
                    ? 'text-sm sm:text-base text-[#171613] hover:bg-[#171613]/[0.02]'
                    : 'text-xs sm:text-sm text-[#171613] dark:text-[#F7F3E8] hover:bg-[#171613]/[0.02] dark:hover:bg-white/[0.02]'
                }`}
              >
                <span className="flex-1 leading-snug">{faq.question}</span>
                <ChevronDown
                  size={16}
                  className={`shrink-0 transition-transform duration-200 ${
                    isTeaser ? 'text-[#4A2E4F]' : 'text-[#B5654A]'
                  } ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {isOpen && (
                <div
                  id={faqId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`px-4 sm:px-5 pb-5 pt-2 text-xs sm:text-sm leading-relaxed ${
                    isTeaser
                      ? 'text-[#171613]/80 border-t border-[#171613]/5'
                      : 'text-[#171613]/75 dark:text-[#F7F3E8]/75 border-t border-[#171613]/5 dark:border-[#F7F3E8]/5'
                  }`}
                >
                  <p>{faq.answer}</p>
                  {faq.link && (
                    <div className="mt-3 pt-2">
                      <Link
                        href={faq.link.href}
                        className={`inline-flex items-center gap-1.5 text-xs font-mono font-bold hover:underline ${
                          isTeaser ? 'text-[#4A2E4F] hover:text-[#3C5B4E]' : 'text-[#4A2E4F] dark:text-[#E8BDDF]'
                        }`}
                      >
                        <span>{faq.link.text}</span>
                        <ExternalLink size={12} />
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
