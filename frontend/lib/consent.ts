/**
 * lib/consent.ts
 *
 * Centralized consent helper for Aformix analytics.
 *
 * Single source of truth for:
 * - Storage mechanism: window.localStorage
 * - Storage key: "cookieConsent"
 * - Values: "accepted" | "declined"
 *
 * Rules:
 * - Default state is "no consent" (null).
 * - SSR-safe: all localStorage and window/document access is guarded.
 * - Handles missing, malformed, or server-side values gracefully without throwing.
 * - Broadcasts consent changes via CustomEvent so listeners (GA4, PostHog) update immediately.
 * - On withdrawal / decline: clears cookies (_ga*, ph_*) and PostHog localStorage entries.
 */

import { useSyncExternalStore } from "react";

export const COOKIE_CONSENT_KEY = "cookieConsent";
export const CONSENT_ACCEPTED = "accepted" as const;
export const CONSENT_DECLINED = "declined" as const;

export type ConsentStatus = typeof CONSENT_ACCEPTED | typeof CONSENT_DECLINED | null;

export const CONSENT_CHANGE_EVENT = "aformix_cookie_consent_changed";
export const OPEN_COOKIE_CONSENT_EVENT = "aformix_open_cookie_consent";

/**
 * Reads the current consent status from localStorage.
 * Returns:
 * - "accepted" if the user has accepted cookies
 * - "declined" if the user has declined cookies
 * - null if unselected, missing, malformed, or running on the server
 */
export function getConsentStatus(): ConsentStatus {
  if (typeof window === "undefined") return null;

  try {
    if (!window.localStorage) return null;
    const raw = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (raw === CONSENT_ACCEPTED) return CONSENT_ACCEPTED;
    if (raw === CONSENT_DECLINED) return CONSENT_DECLINED;
    return null;
  } catch {
    // In restricted iframes or private browsing where localStorage throws
    return null;
  }
}

/**
 * Returns true if and only if the visitor has explicitly accepted cookies.
 * Safe to call in SSR and client environments.
 */
export function hasConsent(): boolean {
  return getConsentStatus() === CONSENT_ACCEPTED;
}

/**
 * React hook for subscribing to consent status changes.
 * SSR-safe and hydration-safe via useSyncExternalStore.
 */
export function useConsent(): boolean {
  return useSyncExternalStore(
    onConsentChange,
    () => hasConsent(),
    () => false
  );
}

/**
 * Clears GA4 and PostHog cookies and storage from the browser.
 * Safe to call anywhere — silently no-ops on server.
 */
export function clearAnalyticsData(): void {
  if (typeof window === "undefined") return;

  try {
    // 1. Clear cookies matching _ga* and ph_* across paths and potential domains
    if (typeof document !== "undefined" && typeof document.cookie === "string") {
      const cookies = document.cookie.split(";");
      const host = window.location?.hostname || "";
      const domains = ["", host, `.${host}`];

      // Also add root domain if on a subdomain (e.g. www.aformix.com -> .aformix.com)
      const hostParts = host.split(".");
      if (hostParts.length > 2) {
        domains.push(`.${hostParts.slice(-2).join(".")}`);
      }

      for (const cookie of cookies) {
        const eqPos = cookie.indexOf("=");
        const rawName = eqPos > -1 ? cookie.slice(0, eqPos) : cookie;
        const name = rawName.trim();

        if (name.startsWith("_ga") || name.startsWith("ph_") || name.toLowerCase().includes("posthog")) {
          for (const domain of domains) {
            const domainAttr = domain ? `; domain=${domain}` : "";
            document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT${domainAttr}`;
          }
        }
      }
    }

    // 2. Clear PostHog localStorage entries
    if (window.localStorage) {
      const keysToRemove: string[] = [];
      for (let i = 0; i < window.localStorage.length; i++) {
        const key = window.localStorage.key(i);
        if (key && (key.startsWith("ph_") || key.toLowerCase().includes("posthog"))) {
          keysToRemove.push(key);
        }
      }
      for (const key of keysToRemove) {
        window.localStorage.removeItem(key);
      }
    }
  } catch {
    // Defensive — never throw
  }
}

/**
 * Saves consent status to localStorage and notifies active listeners.
 * If status is "declined", clears any tracking cookies/storage.
 */
export function setConsentStatus(status: typeof CONSENT_ACCEPTED | typeof CONSENT_DECLINED): void {
  if (typeof window === "undefined") return;

  try {
    if (window.localStorage) {
      window.localStorage.setItem(COOKIE_CONSENT_KEY, status);
    }

    if (status === CONSENT_DECLINED) {
      clearAnalyticsData();

      // Runtime GA4 disable flag and consent signal
      if (typeof window !== "undefined") {
        const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
        if (gaId) {
          (window as unknown as Record<string, unknown>)[`ga-disable-${gaId}`] = true;
        }
        const win = window as unknown as { gtag?: (...args: unknown[]) => void };
        if (typeof win.gtag === "function") {
          win.gtag("consent", "update", {
            analytics_storage: "denied",
            ad_storage: "denied",
          });
        }
      }
    } else if (status === CONSENT_ACCEPTED) {
      // Re-enable GA4 if previously disabled at runtime
      if (typeof window !== "undefined") {
        const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
        if (gaId) {
          (window as unknown as Record<string, unknown>)[`ga-disable-${gaId}`] = false;
        }
        const win = window as unknown as { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
        win.dataLayer = win.dataLayer || [];
        if (!win.gtag) {
          win.gtag = function (...args: unknown[]) {
            win.dataLayer?.push(args);
          };
        }
        win.gtag("consent", "update", {
          analytics_storage: "granted",
          ad_storage: "granted",
        });
      }
    }

    // Broadcast update to all client listeners (e.g. GA4, PostHogProvider)
    if (typeof window.dispatchEvent === "function") {
      try {
        window.dispatchEvent(
          new CustomEvent(CONSENT_CHANGE_EVENT, { detail: status })
        );
      } catch {
        // Fallback for older environments
        const evt = document.createEvent("CustomEvent");
        evt.initCustomEvent(CONSENT_CHANGE_EVENT, false, false, status);
        window.dispatchEvent(evt);
      }
    }
  } catch {
    // Defensive — never throw
  }
}

/**
 * Subscribes to consent status changes. Returns an unsubscribe function.
 * Compatible with useSyncExternalStore.
 */
export function onConsentChange(callback: (status?: ConsentStatus) => void): () => void {
  if (typeof window === "undefined" || typeof window.addEventListener !== "function") {
    return () => {};
  }

  const handler = (event: Event) => {
    const customEvent = event as CustomEvent<ConsentStatus>;
    callback(customEvent.detail ?? getConsentStatus());
  };

  window.addEventListener(CONSENT_CHANGE_EVENT, handler);
  return () => {
    window.removeEventListener(CONSENT_CHANGE_EVENT, handler);
  };
}

/**
 * Triggers the cookie consent banner to reopen so the visitor can change their choice.
 * Safe to call anywhere on the client.
 */
export function openCookieConsent(): void {
  if (typeof window === "undefined") return;
  try {
    window.dispatchEvent(new CustomEvent(OPEN_COOKIE_CONSENT_EVENT));
  } catch {
    const evt = document.createEvent("CustomEvent");
    evt.initCustomEvent(OPEN_COOKIE_CONSENT_EVENT, false, false, null);
    window.dispatchEvent(evt);
  }
}

