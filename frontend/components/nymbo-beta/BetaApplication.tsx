import React from "react";
import Link from "next/link";
import { NYMBO_BETA_CONTENT } from "@/constants/nymboBetaContent";
import { DoodleHouse } from "./BetaDoodles";
import BetaFormFrame from "./BetaFormFrame";

export default function BetaApplication() {
  const { application } = NYMBO_BETA_CONTENT;

  return (
    <section
      id={application.sectionId}
      aria-labelledby="apply-heading"
      className="w-full py-12 sm:py-16 lg:py-20 border-t border-[var(--nymbo-border-light)]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <DoodleHouse className="pointer-events-none mx-auto mb-3 block h-12 w-12 text-[var(--nymbo-plum)] opacity-90 select-none" />

          {/* Section Heading with text-balance */}
          <h2
            id="apply-heading"
            className="text-2xl font-bold tracking-tight text-[var(--nymbo-dark)] sm:text-3xl lg:text-4xl text-balance text-center"
          >
            {application.heading}
          </h2>

          {/* a. Disclosure text: visible, server-rendered, >=14px, >=70% near-black */}
          <p className="mt-6 text-sm sm:text-base leading-relaxed text-[var(--nymbo-dark)]/80 text-left">
            {application.disclosure.part1}
            <a
              href={`mailto:${application.disclosure.contactEmail}`}
              className="font-medium text-[var(--nymbo-plum)] underline underline-offset-4 hover:text-[var(--nymbo-dark)] transition-colors motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nymbo-forest)] rounded-sm"
            >
              {application.disclosure.contactEmail}
            </a>
            {application.disclosure.part2}
            <Link
              href={application.disclosure.privacyPolicyHref}
              className="font-medium text-[var(--nymbo-plum)] underline underline-offset-4 hover:text-[var(--nymbo-dark)] transition-colors motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nymbo-forest)] rounded-sm"
            >
              {application.disclosure.privacyPolicyText}
            </Link>
            {application.disclosure.part3}
          </p>

          {/* b. Single <iframe> with Google Form Embed */}
          <div className="mt-8 w-full">
            <BetaFormFrame
              src={application.embedUrl}
              title={application.iframeTitle}
            />
          </div>

          {/* c. Directly below: Always visible fallback link + plain-text note */}
          <div className="mt-4 text-center text-sm text-[var(--nymbo-dark)]/80">
            <a
              href={application.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="open-form-fallback"
              className="font-semibold text-[var(--nymbo-forest)] underline underline-offset-4 hover:text-[var(--nymbo-dark)] transition-colors motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nymbo-forest)] rounded-sm"
            >
              {application.fallback.linkText}
            </a>
            <span className="ml-1 text-[var(--nymbo-dark)]/70">
              {application.fallback.note}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
