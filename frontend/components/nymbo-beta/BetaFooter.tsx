'use client';

import React from "react";
import Link from "next/link";
import { NYMBO_BETA_CONTENT } from "@/constants/nymboBetaContent";
import { openCookieConsent } from "@/lib/consent";

export default function BetaFooter() {
  const { footer } = NYMBO_BETA_CONTENT;

  return (
    <footer className="w-full border-t border-[var(--nymbo-border-light)] py-10 sm:py-12 bg-[var(--nymbo-ivory)]">
      <div className="mx-auto flex max-w-6xl flex-col lg:flex-row items-center justify-between gap-6 px-4 sm:px-6 lg:px-8 text-xs font-mono text-[var(--nymbo-dark)]/70">
        {/* Brand Identification */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center lg:text-left">
          <span className="font-bold text-[var(--nymbo-dark)]">
            {footer.title}
          </span>
          <span className="hidden sm:inline text-[var(--nymbo-dark)]/70">·</span>
          <span>{footer.tagline}</span>
        </div>

        {/* Footer Navigation Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <Link
            href={footer.privacyLink.href}
            className="text-[var(--nymbo-dark)]/80 hover:text-[var(--nymbo-plum)] underline underline-offset-4 transition-colors motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nymbo-forest)] rounded-sm"
          >
            {footer.privacyLink.text}
          </Link>

          <span className="text-[var(--nymbo-dark)]/70">·</span>

          <Link
            href={footer.termsLink.href}
            className="text-[var(--nymbo-dark)]/80 hover:text-[var(--nymbo-plum)] underline underline-offset-4 transition-colors motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nymbo-forest)] rounded-sm"
          >
            {footer.termsLink.text}
          </Link>

          <span className="text-[var(--nymbo-dark)]/70">·</span>

          <Link
            href={footer.refundLink.href}
            className="text-[var(--nymbo-dark)]/80 hover:text-[var(--nymbo-plum)] underline underline-offset-4 transition-colors motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nymbo-forest)] rounded-sm"
          >
            {footer.refundLink.text}
          </Link>

          <span className="text-[var(--nymbo-dark)]/70">·</span>

          <Link
            href={footer.aformixLink.href}
            className="text-[var(--nymbo-dark)]/80 hover:text-[var(--nymbo-plum)] underline underline-offset-4 transition-colors motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nymbo-forest)] rounded-sm"
          >
            {footer.aformixLink.text}
          </Link>

          <span className="text-[var(--nymbo-dark)]/70">·</span>

          <button
            type="button"
            onClick={openCookieConsent}
            className="text-[var(--nymbo-dark)]/80 hover:text-[var(--nymbo-plum)] underline underline-offset-4 transition-colors motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nymbo-forest)] rounded-sm cursor-pointer bg-transparent border-0 p-0 font-inherit"
          >
            Cookie settings
          </button>
        </div>

        {/* Copyright */}
        <div>
          <span>{footer.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
