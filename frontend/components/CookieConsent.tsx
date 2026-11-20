'use client';

import React, { useState, useEffect } from "react";
import { X, Cookie } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import Link from "next/link";
import {
  getConsentStatus,
  setConsentStatus,
  CONSENT_ACCEPTED,
  CONSENT_DECLINED,
  OPEN_COOKIE_CONSENT_EVENT,
} from "@/lib/consent";

const CookieConsent: React.FC = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = getConsentStatus();

    // Default state is "no consent" (null). Show banner only if no choice is saved.
    if (!consent) {
      // trackEvent checks hasConsent() at call time, so this is a silent no-op
      // preserving existing telemetry taxonomy without leaking requests before consent
      trackEvent("cookie_banner_shown");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShowBanner(true);
    }

    const handleOpen = () => {
      setShowBanner(true);
    };

    window.addEventListener(OPEN_COOKIE_CONSENT_EVENT, handleOpen);
    return () => {
      window.removeEventListener(OPEN_COOKIE_CONSENT_EVENT, handleOpen);
    };
  }, []);

  const handleAccept = () => {
    // 1. Persist consent and notify analytics loaders
    setConsentStatus(CONSENT_ACCEPTED);

    // 2. Track consent choice from this moment onward
    trackEvent("cookie_consent", {
      action: "accepted",
    });

    setShowBanner(false);
  };

  const handleDecline = () => {
    // 1. Attempt to track consent decline (silent no-op due to lack of consent)
    trackEvent("cookie_consent", {
      action: "declined",
    });

    // 2. Persist decline, stop tracking, and purge any cookies / storage
    setConsentStatus(CONSENT_DECLINED);

    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <aside
      aria-label="Cookie consent banner"
      className="cookie-consent-wrapper"
    >
      <div className="cookie-consent-card">
        {/* Architectural top highlight matching homepage contact/folio plate */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#009FA8] to-transparent opacity-90"
          aria-hidden="true"
        />

        {/* Close button */}
        <button
          onClick={handleDecline}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 rounded-lg text-[#11134D]/60 hover:text-[#11134D] hover:bg-[#11134D]/5 dark:text-[#F4F1EA]/60 dark:hover:text-[#F4F1EA] dark:hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Close cookie consent"
        >
          <X size={18} />
        </button>

        {/* Content layout */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 pr-6 lg:pr-8">
          <div className="space-y-1.5 max-w-2xl">
            {/* Folio Kicker / Eyebrow */}
            <div className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-[#009FA8]">
              <Cookie size={14} className="text-[#009FA8] shrink-0" aria-hidden="true" />
              <span>Cookie Consent</span>
            </div>

            {/* Headline */}
            <h3 className="text-base sm:text-lg font-bold text-[#11134D] dark:text-[#F4F1EA] tracking-tight leading-snug">
              We value your privacy
            </h3>

            {/* Description */}
            <p className="text-xs sm:text-sm text-[#11134D]/80 dark:text-[#F4F1EA]/75 leading-relaxed">
              We use cookies to enhance your browsing experience, analyze site traffic, and personalize content.
              By clicking &ldquo;Accept Cookies&rdquo;, you consent to our use of cookies. Learn more in our{" "}
              <Link
                href="/privacy-policy"
                prefetch={false}
                className="text-[#009FA8] hover:text-[#008F9C] font-semibold underline underline-offset-4 decoration-[#009FA8]/40 hover:decoration-[#009FA8] transition-colors"
              >
                Privacy Policy
              </Link>.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-row items-center gap-3 shrink-0 pt-1 lg:pt-0">
            <button
              onClick={handleAccept}
              className="btn-cookie-accept flex-1 sm:flex-none"
            >
              <span>Accept Cookies</span>
            </button>
            <button
              onClick={handleDecline}
              className="btn-cookie-decline flex-1 sm:flex-none"
            >
              <span>Decline</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default CookieConsent;
