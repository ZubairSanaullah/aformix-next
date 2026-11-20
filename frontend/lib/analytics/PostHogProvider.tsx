"use client";

/**
 * lib/analytics/PostHogProvider.tsx
 *
 * PostHog initialization provider for Next.js App Router.
 *
 * Responsibilities:
 * - Initializes PostHog only when visitor cookie consent has been granted
 * - Tracks page views on client-side route changes (App Router navigation)
 * - Does NOT replay events that happened prior to consent
 * - User identification is handled separately via PostHogIdentify
 * - Listens for consent updates reactively via useConsent
 */

import { Suspense, useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { getPostHogClient, resetPostHogClientInstance } from "./posthog-client";
import { POSTHOG_EVENTS } from "./events";
import { useConsent } from "@/lib/consent";

// ─────────────────────────────────────────────────────────────────────────────
// Inner component — needs Suspense boundary because of useSearchParams
// ─────────────────────────────────────────────────────────────────────────────

function PostHogPageView() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const consented = useConsent();

    // Track page views only when consented, on route changes or when consent is first granted
    useEffect(() => {
        if (!consented) {
            resetPostHogClientInstance();
            return;
        }

        const ph = getPostHogClient();
        if (!ph) return;

        const url =
            pathname +
            (searchParams?.toString() ? `?${searchParams.toString()}` : "");

        ph.capture(POSTHOG_EVENTS.PAGE_VIEW, {
            path: pathname,
            $current_url: url,
            referrer:
                typeof document !== "undefined" ? document.referrer : "",
        });
    }, [consented, pathname, searchParams]);

    return null;
}

// ─────────────────────────────────────────────────────────────────────────────
// Public provider — Suspense wrapper required for useSearchParams in App Router
// ─────────────────────────────────────────────────────────────────────────────

interface PostHogProviderProps {
    children: React.ReactNode;
}

export default function PostHogProvider({ children }: PostHogProviderProps) {
    return (
        <>
            <Suspense fallback={null}>
                <PostHogPageView />
            </Suspense>
            {children}
        </>
    );
}
