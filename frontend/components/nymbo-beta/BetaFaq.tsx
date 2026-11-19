import React from "react";
import { NYMBO_BETA_CONTENT } from "@/constants/nymboBetaContent";

export default function BetaFaq() {
  const { faq } = NYMBO_BETA_CONTENT;
  const approvedFaqs = faq.items.filter((item) => item.approved);

  return (
    <section
      id={faq.sectionId}
      aria-labelledby="faq-heading"
      className="w-full py-12 sm:py-16 lg:py-20 border-t border-[var(--nymbo-border-light)]"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading with text-balance */}
        <div className="text-center sm:text-left">
          <h2
            id="faq-heading"
            className="text-2xl font-bold tracking-tight text-[var(--nymbo-dark)] sm:text-3xl lg:text-4xl text-balance"
          >
            {faq.heading}
          </h2>
        </div>

        {/* Native <details>/<summary> Accordion (No JS, Zero Hydration Dependencies) */}
        <div className="mt-8 sm:mt-12 divide-y divide-[var(--nymbo-border-light)] border-y border-[var(--nymbo-border-light)]">
          {approvedFaqs.map((item) => (
            <details
              key={item.id}
              data-faq={item.id}
              data-faq-id={item.id}
              className="group py-5 transition-colors motion-safe:transition-colors"
            >
              <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-4 text-left font-semibold text-base sm:text-lg text-[var(--nymbo-dark)] hover:text-[var(--nymbo-plum)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nymbo-forest)] rounded-md py-1">
                <span>{item.question}</span>
                {/* CSS-only open indicator (rotates via group-open:rotate-180) */}
                <svg
                  className="h-5 w-5 shrink-0 text-[var(--nymbo-dark)]/60 group-open:rotate-180 transition-transform motion-safe:transition-transform motion-reduce:transition-none"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </summary>

              {/* Answer content (Always in DOM) */}
              <div className="pt-3 pb-2 text-sm sm:text-base leading-relaxed text-[var(--nymbo-dark)]/80">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
