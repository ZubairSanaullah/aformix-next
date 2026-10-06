'use client';

import React, { useEffect, useRef, useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import type { ServiceFAQItem } from "@/types/service";

interface ServiceFAQProps {
  faqs: ServiceFAQItem[];
}

const ServiceFAQ: React.FC<ServiceFAQProps> = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [visibleItems, setVisibleItems] = useState<boolean[]>([]);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (faqs) {
      setVisibleItems(Array(faqs.length).fill(false));
    }
  }, [faqs]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            setVisibleItems((prev) => {
              if (prev[index]) return prev;
              const next = [...prev];
              next[index] = true;
              return next;
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [faqs]);

  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="section-padding relative w-full" aria-labelledby="faq-heading">
      <div className="relative max-w-4xl mx-auto px-6 md:px-12">
        <div className="section-header-reveal flex flex-col items-center mb-16 text-center">
          <span className="text-primary font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
            Questions Answered
          </span>
          <h2 className="heading-2 mb-6" id="faq-heading">
            Frequently Asked Questions
          </h2>
          <p className="text-[var(--color-text-muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
            Key details about how engagements work, engineering ownership, and delivery timelines.
          </p>
        </div>

        <div className="space-y-4 md:space-y-5 relative z-10">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const isVisible = visibleItems[index];
            return (
              <div
                key={faq.id || index}
                ref={(el) => { itemRefs.current[index] = el; }}
                data-index={index}
                className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "bg-white dark:bg-slate-900 border-[#009FA8] ring-1 ring-[#009FA8]/30 shadow-md"
                    : "bg-white dark:bg-slate-900 border-[var(--color-border)] shadow-sm hover:border-[var(--color-border-hover)]"
                } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-6 md:px-8 py-5 md:py-6 flex items-center justify-between text-left gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-base md:text-lg font-bold text-[var(--color-text)] transition-colors flex-1">
                    {faq.question}
                  </span>
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 shrink-0 ${
                      isOpen
                        ? "bg-[#009FA8] text-[#11134D] rotate-180 shadow-sm"
                        : "bg-[var(--color-border)]/30 text-[var(--color-text-muted)]"
                    }`}
                  >
                    <ChevronDown size={18} />
                  </div>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-6 md:px-8 pb-6 pt-2 text-[var(--color-text-muted)] text-sm md:text-base leading-relaxed border-t border-[var(--color-border)]">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServiceFAQ;
