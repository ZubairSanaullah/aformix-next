import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  COOKIE_CONSENT_KEY,
  CONSENT_ACCEPTED,
  CONSENT_DECLINED,
  getConsentStatus,
  hasConsent,
  setConsentStatus,
  clearAnalyticsData,
  onConsentChange,
  openCookieConsent,
  OPEN_COOKIE_CONSENT_EVENT,
} from "../consent";
import { trackEvent } from "../analytics";
import { getPostHogClient, resetPostHogClientInstance } from "../analytics/posthog-client";
import { trackPostHogEvent, POSTHOG_EVENTS } from "../analytics/events";
import posthog from "posthog-js";

// Mock posthog-js
vi.mock("posthog-js", () => {
  const mockPostHog = {
    init: vi.fn(),
    capture: vi.fn(),
    identify: vi.fn(),
    reset: vi.fn(),
    opt_out_capturing: vi.fn(),
    debug: vi.fn(),
  };
  return {
    default: mockPostHog,
    type: {},
  };
});

describe("Analytics Consent Gating Suite", () => {
  let mockStorage: Record<string, string> = {};
  let mockCookies: string[] = [];
  let eventListeners: Record<string, Array<(e: Event) => void>> = {};

  beforeEach(() => {
    mockStorage = {};
    mockCookies = [];
    eventListeners = {};
    resetPostHogClientInstance();
    vi.clearAllMocks();

    // Setup global window mock
    const mockLocalStorage = {
      getItem: vi.fn((key: string) => mockStorage[key] ?? null),
      setItem: vi.fn((key: string, val: string) => {
        mockStorage[key] = val;
      }),
      removeItem: vi.fn((key: string) => {
        delete mockStorage[key];
      }),
      clear: vi.fn(() => {
        mockStorage = {};
      }),
      get length() {
        return Object.keys(mockStorage).length;
      },
      key: vi.fn((i: number) => Object.keys(mockStorage)[i] ?? null),
    };

    const mockWindow = {
      localStorage: mockLocalStorage,
      location: { hostname: "www.aformix.com" },
      addEventListener: vi.fn((event: string, handler: (e: Event) => void) => {
        if (!eventListeners[event]) eventListeners[event] = [];
        eventListeners[event].push(handler);
      }),
      removeEventListener: vi.fn((event: string, handler: (e: Event) => void) => {
        if (eventListeners[event]) {
          eventListeners[event] = eventListeners[event].filter((h) => h !== handler);
        }
      }),
      dispatchEvent: vi.fn((event: Event) => {
        const handlers = eventListeners[event.type] || [];
        handlers.forEach((h) => h(event));
        return true;
      }),
      gtag: vi.fn(),
      dataLayer: [] as unknown[],
    };

    const mockDocument = {
      get cookie() {
        return mockCookies.join("; ");
      },
      set cookie(val: string) {
        // Simple cookie setter simulation: if expired, remove; else push/update
        const parts = val.split(";");
        const [name, cookieVal] = parts[0].split("=");
        const trimmedName = name.trim();
        const isExpired = val.includes("expires=Thu, 01 Jan 1970");

        if (isExpired) {
          mockCookies = mockCookies.filter((c) => !c.startsWith(`${trimmedName}=`));
        } else {
          mockCookies = mockCookies.filter((c) => !c.startsWith(`${trimmedName}=`));
          mockCookies.push(`${trimmedName}=${cookieVal || ""}`);
        }
      },
    };

    vi.stubGlobal("window", mockWindow);
    vi.stubGlobal("document", mockDocument);
    vi.stubGlobal("CustomEvent", class CustomEvent {
      type: string;
      detail: unknown;
      constructor(type: string, params?: { detail?: unknown }) {
        this.type = type;
        this.detail = params?.detail;
      }
    });

    process.env.NEXT_PUBLIC_POSTHOG_KEY = "phc_test_valid_key_12345";
    process.env.NEXT_PUBLIC_POSTHOG_HOST = "https://us.i.posthog.com";
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    delete process.env.NEXT_PUBLIC_POSTHOG_KEY;
    delete process.env.NEXT_PUBLIC_POSTHOG_HOST;
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // 1. Consent Helper (lib/consent.ts)
  // ─────────────────────────────────────────────────────────────────────────────

  describe("Consent Helper: getConsentStatus & hasConsent", () => {
    it("returns null and hasConsent=false when no choice is in localStorage (initial visit)", () => {
      expect(getConsentStatus()).toBeNull();
      expect(hasConsent()).toBe(false);
    });

    it("returns 'accepted' and hasConsent=true when localStorage has 'accepted'", () => {
      mockStorage[COOKIE_CONSENT_KEY] = CONSENT_ACCEPTED;
      expect(getConsentStatus()).toBe(CONSENT_ACCEPTED);
      expect(hasConsent()).toBe(true);
    });

    it("returns 'declined' and hasConsent=false when localStorage has 'declined'", () => {
      mockStorage[COOKIE_CONSENT_KEY] = CONSENT_DECLINED;
      expect(getConsentStatus()).toBe(CONSENT_DECLINED);
      expect(hasConsent()).toBe(false);
    });

    it("returns null and hasConsent=false for malformed or arbitrary values", () => {
      const malformedValues = ["", "true", "false", "yes", "no", "ACCEPTED", "DECLINED", "1", "0", "{}"];
      for (const val of malformedValues) {
        mockStorage[COOKIE_CONSENT_KEY] = val;
        expect(getConsentStatus()).toBeNull();
        expect(hasConsent()).toBe(false);
      }
    });

    it("handles localStorage read exceptions (e.g. security sandbox) gracefully without throwing", () => {
      (window.localStorage.getItem as ReturnType<typeof vi.fn>).mockImplementationOnce(() => {
        throw new Error("SecurityError: Access is denied");
      });
      expect(getConsentStatus()).toBeNull();
      expect(hasConsent()).toBe(false);
    });

    it("is SSR-safe: returns null and hasConsent=false when window is undefined", () => {
      vi.stubGlobal("window", undefined);
      expect(getConsentStatus()).toBeNull();
      expect(hasConsent()).toBe(false);
    });
  });

  describe("Consent Helper: setConsentStatus & onConsentChange", () => {
    it("saves 'accepted' to localStorage and notifies subscribers", () => {
      const listener = vi.fn();
      const unsubscribe = onConsentChange(listener);

      setConsentStatus(CONSENT_ACCEPTED);

      expect(mockStorage[COOKIE_CONSENT_KEY]).toBe(CONSENT_ACCEPTED);
      expect(hasConsent()).toBe(true);
      expect(listener).toHaveBeenCalledWith(CONSENT_ACCEPTED);

      unsubscribe();
    });

    it("saves 'declined' to localStorage and notifies subscribers", () => {
      const listener = vi.fn();
      const unsubscribe = onConsentChange(listener);

      setConsentStatus(CONSENT_DECLINED);

      expect(mockStorage[COOKIE_CONSENT_KEY]).toBe(CONSENT_DECLINED);
      expect(hasConsent()).toBe(false);
      expect(listener).toHaveBeenCalledWith(CONSENT_DECLINED);

      unsubscribe();
    });

    it("unsubscribing correctly detaches the listener", () => {
      const listener = vi.fn();
      const unsubscribe = onConsentChange(listener);

      unsubscribe();
      setConsentStatus(CONSENT_ACCEPTED);

      expect(listener).not.toHaveBeenCalled();
    });

    it("declining consent triggers clearAnalyticsData to purge cookies and storage", () => {
      mockCookies = ["_ga=GA1.1.12345", "_ga_ABCDEF=GS1.1.123", "ph_test_posthog=xyz", "session=safe_token"];
      mockStorage["ph_test_posthog"] = "local_ph_val";
      mockStorage["unrelated_setting"] = "keep_this";

      setConsentStatus(CONSENT_DECLINED);

      // _ga and ph cookies should be purged, session preserved
      expect(mockCookies.some((c) => c.startsWith("_ga"))).toBe(false);
      expect(mockCookies.some((c) => c.startsWith("ph_"))).toBe(false);
      expect(mockCookies.some((c) => c.startsWith("session="))).toBe(true);

      // ph_ storage purged, unrelated preserved
      expect(mockStorage["ph_test_posthog"]).toBeUndefined();
      expect(mockStorage["unrelated_setting"]).toBe("keep_this");
    });
  });

  describe("Consent Helper: clearAnalyticsData", () => {
    it("is SSR-safe and does not throw when window is undefined", () => {
      vi.stubGlobal("window", undefined);
      expect(() => clearAnalyticsData()).not.toThrow();
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // 2. trackEvent Gating (lib/analytics.ts)
  // ─────────────────────────────────────────────────────────────────────────────

  describe("trackEvent Consent Gating", () => {
    it("does nothing when visitor has not made a consent choice (default no-consent)", () => {
      trackEvent("beta_page_view", { source: "test" });
      expect(window.gtag).not.toHaveBeenCalled();
    });

    it("does nothing when visitor has declined consent", () => {
      mockStorage[COOKIE_CONSENT_KEY] = CONSENT_DECLINED;
      trackEvent("beta_page_view", { source: "test" });
      expect(window.gtag).not.toHaveBeenCalled();
    });

    it("forwards the event to window.gtag when visitor has accepted consent", () => {
      mockStorage[COOKIE_CONSENT_KEY] = CONSENT_ACCEPTED;
      trackEvent("beta_page_view", { source: "test" });
      expect(window.gtag).toHaveBeenCalledTimes(1);
      expect(window.gtag).toHaveBeenCalledWith("event", "beta_page_view", { source: "test" });
    });

    it("is SSR-safe: does not throw and does nothing when window is undefined", () => {
      vi.stubGlobal("window", undefined);
      expect(() => trackEvent("beta_page_view")).not.toThrow();
    });

    it("handles missing window.gtag gracefully without throwing", () => {
      mockStorage[COOKIE_CONSENT_KEY] = CONSENT_ACCEPTED;
      delete (window as unknown as { gtag?: unknown }).gtag;
      expect(() => trackEvent("beta_page_view")).not.toThrow();
    });

    it("catches and suppresses any runtime error inside window.gtag without throwing", () => {
      mockStorage[COOKIE_CONSENT_KEY] = CONSENT_ACCEPTED;
      (window.gtag as ReturnType<typeof vi.fn>).mockImplementationOnce(() => {
        throw new Error("Gtag network failure");
      });
      expect(() => trackEvent("beta_page_view")).not.toThrow();
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // 3. PostHog Client Consent Gating (lib/analytics/posthog-client.ts)
  // ─────────────────────────────────────────────────────────────────────────────

  describe("PostHog Client Consent Gating", () => {
    it("returns null and skips posthog.init when no consent is stored", () => {
      const client = getPostHogClient();
      expect(client).toBeNull();
      expect(posthog.init).not.toHaveBeenCalled();
    });

    it("returns null and skips posthog.init when consent is declined", () => {
      mockStorage[COOKIE_CONSENT_KEY] = CONSENT_DECLINED;
      const client = getPostHogClient();
      expect(client).toBeNull();
      expect(posthog.init).not.toHaveBeenCalled();
    });

    it("initialises posthog-js when consent is accepted", () => {
      mockStorage[COOKIE_CONSENT_KEY] = CONSENT_ACCEPTED;
      const client = getPostHogClient();
      expect(client).toBe(posthog);
      expect(posthog.init).toHaveBeenCalledWith(
        "phc_test_valid_key_12345",
        expect.objectContaining({
          api_host: "https://us.i.posthog.com",
          capture_pageview: false,
          persistence: "localStorage+cookie",
        })
      );
    });

    it("is SSR-safe: returns null when window is undefined", () => {
      vi.stubGlobal("window", undefined);
      mockStorage[COOKIE_CONSENT_KEY] = CONSENT_ACCEPTED;
      expect(getPostHogClient()).toBeNull();
      expect(posthog.init).not.toHaveBeenCalled();
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // 4. trackPostHogEvent Consent Gating (lib/analytics/events.ts)
  // ─────────────────────────────────────────────────────────────────────────────

  describe("trackPostHogEvent Consent Gating", () => {
    it("does nothing when visitor has not consented", () => {
      trackPostHogEvent(POSTHOG_EVENTS.CTA_CLICKED, {
        cta_name: "Test CTA",
        location: "hero",
      });
      expect(posthog.capture).not.toHaveBeenCalled();
    });

    it("does nothing when visitor has declined consent", () => {
      mockStorage[COOKIE_CONSENT_KEY] = CONSENT_DECLINED;
      trackPostHogEvent(POSTHOG_EVENTS.CTA_CLICKED, {
        cta_name: "Test CTA",
        location: "hero",
      });
      expect(posthog.capture).not.toHaveBeenCalled();
    });

    it("forwards event to posthog.capture when consent is accepted", () => {
      mockStorage[COOKIE_CONSENT_KEY] = CONSENT_ACCEPTED;
      trackPostHogEvent(POSTHOG_EVENTS.CTA_CLICKED, {
        cta_name: "Test CTA",
        location: "hero",
      });
      expect(posthog.capture).toHaveBeenCalledWith(POSTHOG_EVENTS.CTA_CLICKED, {
        cta_name: "Test CTA",
        location: "hero",
      });
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // 5. Change-Your-Choice (openCookieConsent & Settings Reopening)
  // ─────────────────────────────────────────────────────────────────────────────

  describe("Change-Your-Choice (openCookieConsent)", () => {
    it("dispatches OPEN_COOKIE_CONSENT_EVENT when openCookieConsent is called", () => {
      let eventFired = false;
      const listener = (e: Event) => {
        if (e.type === OPEN_COOKIE_CONSENT_EVENT) {
          eventFired = true;
        }
      };

      window.addEventListener(OPEN_COOKIE_CONSENT_EVENT, listener);
      openCookieConsent();
      expect(eventFired).toBe(true);
      window.removeEventListener(OPEN_COOKIE_CONSENT_EVENT, listener);
    });

    it("is SSR-safe: does not throw when window is undefined", () => {
      vi.stubGlobal("window", undefined);
      expect(() => openCookieConsent()).not.toThrow();
    });

    it("purges storage and disables runtime tracking when switching from accepted to declined", () => {
      // 1. Initial accepted state
      setConsentStatus(CONSENT_ACCEPTED);
      mockCookies.push("_ga=GA1.1.12345");
      mockCookies.push("ph_phc_token=abc");
      mockStorage["ph_phc_token_posthog"] = '{"distinct_id":"123"}';
      expect(hasConsent()).toBe(true);

      // 2. User reopens banner via cookie settings and clicks decline
      setConsentStatus(CONSENT_DECLINED);
      expect(hasConsent()).toBe(false);
      expect(getConsentStatus()).toBe(CONSENT_DECLINED);
      expect(mockCookies.length).toBe(0);
      expect(mockStorage["ph_phc_token_posthog"]).toBeUndefined();

      // 3. trackEvent is now a no-op
      vi.clearAllMocks();
      trackEvent("test_after_decline");
      expect(window.gtag).not.toHaveBeenCalled();
    });
  });
});
