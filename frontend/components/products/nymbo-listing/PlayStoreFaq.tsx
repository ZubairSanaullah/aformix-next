'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { NYMBO_FAQS } from '@/constants/nymboListingData';

export default function PlayStoreFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="w-full my-8" aria-labelledby="faq-heading">
      <div className="flex items-center gap-2 mb-4">
        <HelpCircle size={20} className="text-[#3C5B4E] dark:text-[#9EC4AF]" aria-hidden="true" />
        <h2
          id="faq-heading"
          className="text-lg sm:text-xl font-bold text-[#171613] dark:text-[#F7F3E8] tracking-tight"
        >
          Frequently asked questions
        </h2>
      </div>

      <div className="space-y-3">
        {NYMBO_FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          const faqId = `faq-answer-${idx}`;
          const buttonId = `faq-btn-${idx}`;

          return (
            <div
              key={idx}
              className="rounded-2xl border border-[#171613]/10 dark:border-[#F7F3E8]/12 bg-white/60 dark:bg-[#1A181F]/70 overflow-hidden shadow-sm transition-colors"
            >
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={faqId}
                onClick={() => toggleItem(idx)}
                className="w-full flex items-center justify-between p-4 sm:p-5 text-left text-xs sm:text-sm font-bold text-[#171613] dark:text-[#F7F3E8] hover:bg-[#171613]/[0.02] dark:hover:bg-white/[0.02] cursor-pointer gap-4"
              >
                <span className="flex-1">{faq.question}</span>
                <ChevronDown
                  size={16}
                  className={`text-[#B5654A] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div
                  id={faqId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="px-4 sm:px-5 pb-4 pt-1 text-xs sm:text-sm text-[#171613]/75 dark:text-[#F7F3E8]/75 leading-relaxed border-t border-[#171613]/5 dark:border-[#F7F3E8]/5"
                >
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
