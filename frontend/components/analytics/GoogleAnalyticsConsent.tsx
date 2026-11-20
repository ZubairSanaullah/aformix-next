"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import { useConsent } from "@/lib/consent";

interface GoogleAnalyticsConsentProps {
  gaId: string;
}

/**
 * Consent-gated Google Analytics loader.
 *
 * Rules:
 * - Default state is "no consent" (does not render GA4 script on first visit).
 * - Only mounts GoogleAnalytics from @next/third-parties/google if user has accepted cookies.
 * - Reactive via useSyncExternalStore: mounts immediately when visitor accepts.
 * - If consent is declined or withdrawn, unmounts GA4.
 */
export default function GoogleAnalyticsConsent({ gaId }: GoogleAnalyticsConsentProps) {
  const consented = useConsent();

  if (!consented || !gaId) {
    return null;
  }

  return <GoogleAnalytics gaId={gaId} />;
}
