import React from "react";
import { NYMBO_BETA_CONTENT } from "@/constants/nymboBetaContent";
import { DoodleCheckbox } from "./BetaDoodles";

export default function BetaProcess() {
  const { process } = NYMBO_BETA_CONTENT;

  return (
    <section
      id={process.sectionId}
      aria-labelledby="process-heading"
      className="w-full py-12 sm:py-16 lg:py-20 border-t border-[var(--nymbo-border-light)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="process-heading"
            className="text-2xl font-bold tracking-tight text-[var(--nymbo-dark)] sm:text-3xl lg:text-4xl text-balance"
          >
            {process.heading}
          </h2>
        </div>

        {/* Semantic <ol> with 4 Steps (Numeral badges removed, STEP n mono label preserved) */}
        <ol className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 list-none p-0">
          {process.steps.map((item) => (
            <li
              key={item.step}
              className="flex flex-col justify-start rounded-2xl border border-[var(--nymbo-border-light)] bg-white/70 p-6 shadow-sm transition-colors motion-safe:transition-colors hover:border-[var(--nymbo-plum)]/30"
            >
              {/* Step Label in Geist Mono */}
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--nymbo-forest)]">
                  STEP {item.step}
                </span>
              </div>

              {/* Step Title (<h3>) */}
              <h3 className="mt-4 text-lg font-bold tracking-tight text-[var(--nymbo-dark)]">
                {item.title}
              </h3>

              {/* Step Description (14px base, 80% near-black) */}
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--nymbo-dark)]/80">
                {item.description}
              </p>
            </li>
          ))}
        </ol>

        {/* "What we look for" Selection Criteria List */}
        <div className="mt-10 sm:mt-12 rounded-2xl border border-[var(--nymbo-border-light)] bg-white/70 p-6 sm:p-8 shadow-sm relative">
          <DoodleCheckbox className="pointer-events-none absolute right-5 top-5 hidden h-10 w-10 text-[var(--nymbo-forest)] opacity-80 select-none sm:block" />

          <h3
            id="selection"
            className="text-lg sm:text-xl font-bold tracking-tight text-[var(--nymbo-dark)] scroll-mt-24 pr-12"
          >
            {process.criteriaHeading}
          </h3>

          <ul className="mt-4 space-y-2.5 text-sm sm:text-base text-[var(--nymbo-dark)]/80 list-disc pl-5">
            {process.criteria.map((criterion, idx) => (
              <li key={idx} className="leading-relaxed">
                {criterion}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
