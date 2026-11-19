import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { NYMBO_BETA_CONTENT } from "@/constants/nymboBetaContent";

export default function BetaHeader() {
  const { header } = NYMBO_BETA_CONTENT;

  return (
    <>
      {/* Skip to Main Content Link for Keyboard Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-[var(--nymbo-plum)] focus:text-[var(--nymbo-ivory)] focus:font-medium focus:text-sm focus:rounded-full focus:shadow-md focus:outline-none focus:ring-2 focus:ring-[var(--nymbo-forest)] focus:ring-offset-2"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 w-full border-b border-[var(--nymbo-border-light)] bg-[var(--nymbo-ivory)]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Back Link */}
          <Link
            href={header.backLink.href}
            className="inline-flex min-h-[44px] items-center gap-2 text-xs sm:text-sm font-medium text-[var(--nymbo-dark)]/80 hover:text-[var(--nymbo-plum)] transition-colors motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nymbo-forest)] rounded-md px-1"
          >
            <ArrowLeft className="w-4 h-4 shrink-0 text-[var(--nymbo-plum)]" aria-hidden="true" />
            <span>{header.backLink.text}</span>
          </Link>

          {/* Right Group: Attribution + Apply CTA */}
          <div className="flex items-center gap-3 sm:gap-6">
            <span
              className="hidden sm:inline font-mono text-xs uppercase tracking-[0.2em] font-semibold text-[var(--nymbo-dark)]/70"
              aria-label="Parent company attribution"
            >
              {header.endorsement}
            </span>

            <a
              href={header.applyButton.href}
              data-cta="apply-header"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[var(--nymbo-plum)] px-5 py-2 text-xs sm:text-sm font-semibold text-[var(--nymbo-ivory)] shadow-sm hover:opacity-95 transition-opacity motion-safe:transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nymbo-forest)] focus-visible:ring-offset-2"
            >
              {header.applyButton.text}
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
