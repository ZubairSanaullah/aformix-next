import React from "react";
import { NYMBO_BETA_CONTENT } from "@/constants/nymboBetaContent";

export default function BetaBenefits() {
  const { benefits } = NYMBO_BETA_CONTENT;

  return (
    <section
      id={benefits.sectionId}
      aria-labelledby="benefits-heading"
      className="w-full py-12 sm:py-16 lg:py-20 border-t border-[var(--nymbo-border-light)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="benefits-heading"
            className="text-2xl font-bold tracking-tight text-[var(--nymbo-dark)] sm:text-3xl lg:text-4xl text-balance"
          >
            {benefits.heading}
          </h2>
        </div>

        <div className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {benefits.items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-start rounded-2xl border border-[var(--nymbo-border-light)] bg-white/70 p-6 sm:p-7 shadow-sm transition-colors motion-safe:transition-colors hover:border-[var(--nymbo-plum)]/30"
            >
              <h3 className="text-lg font-bold tracking-tight text-[var(--nymbo-dark)]">
                {item.title}
              </h3>

              {/* Description (14px base / 16px sm, 80% near-black) */}
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--nymbo-dark)]/80">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
