'use client';

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { ServiceFAQItem } from "@/types/service";
import Divider from "@/components/Divider";

interface ServiceFAQProps {
  faqs: ServiceFAQItem[];
}

const ServiceFAQ: React.FC<ServiceFAQProps> = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="reveal section-padding relative overflow-hidden w-full" aria-labelledby="faq-heading">
      <div className="relative max-w-4xl mx-auto px-6 md:px-12 z-10">
        <div className="section-header-reveal flex flex-col items-center mb-16 text-center">
          <span className="text-primary font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
            FAQ
          </span>
          <h2 className="heading-2 mb-6" id="faq-heading">
            Questions Answered
          </h2>
          <p className="text-[var(--color-text-muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
            Clear answers about how we scope, engineer, and deliver software solutions.
          </p>
        </div>

        <div className="space-y-4 relative z-10">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.id || index}
                className="group relative overflow-hidden rounded-2xl border border-[var(--color-border)] hover:border-primary/40 bg-[var(--color-surface)] shadow-sm hover:shadow-md transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="relative w-full px-6 md:px-8 py-5 md:py-6 flex items-center justify-between text-left gap-4 cursor-pointer"
                >
                  <span className="text-base md:text-xl font-bold transition-colors flex-1 text-[var(--color-text)]">
                    {faq.question}
                  </span>
                  <div className={`w-9 h-9 min-w-[2.25rem] min-h-[2.25rem] rounded-full flex items-center justify-center transition-all duration-300 shrink-0 ${
                    isOpen ? "bg-primary text-[#11134D] rotate-180 shadow-md shadow-primary/20" : "bg-[var(--color-surface-elevated)] text-[var(--color-text-muted)]"
                  }`}>
                    <ChevronDown size={18} />
                  </div>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}>
                  <div className="px-6 md:px-8 pb-6 pt-2 text-[var(--color-text-muted)] text-sm md:text-base leading-relaxed border-t border-[var(--color-border)]">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <Divider />
    </section>
  );
};

export default ServiceFAQ;
