declare global {
    interface Window {
        gtag?: (
            command: "event",
            eventName: string,
            params?: Record<string, unknown>
        ) => void;
        dataLayer?: unknown[];
    }
}

export { };

import { hasConsent } from "./consent";

/**
 * Global analytics event dispatch helper.
 *
 * Rules:
 * - Checks cookie consent at call time — silent no-op if user has not accepted cookies.
 * - SSR-safe (returns cleanly if window is undefined).
 * - Never throws.
 */
export function trackEvent(
    eventName: string,
    params?: Record<string, unknown>
): void {
    try {
        if (typeof window === "undefined") return;

        // Consent gating: do not track if visitor has not accepted cookies
        if (!hasConsent()) return;

        if (!window.gtag) return;

        window.gtag("event", eventName, params);
    } catch {
        // Analytics must never throw or break caller
    }
}
