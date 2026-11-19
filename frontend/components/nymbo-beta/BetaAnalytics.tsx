"use client";

import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";

export default function BetaAnalytics() {
  const formViewFiredRef = useRef(false);

  useEffect(() => {
    // 1. Delegated click listener on document for [data-cta]
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const ctaElement = target?.closest?.("[data-cta]");
      if (ctaElement) {
        const cta = ctaElement.getAttribute("data-cta");
        if (cta) {
          trackEvent("nymbo_beta_cta_click", { cta });
        }
      }
    };

    // 2. Capture-phase "toggle" listener for <details> (open only)
    const handleToggle = (e: Event) => {
      const target = e.target as HTMLDetailsElement | null;
      if (target && target.tagName === "DETAILS" && target.open) {
        const faqId = target.getAttribute("data-faq-id");
        if (faqId) {
          trackEvent("nymbo_beta_faq_open", { faq_id: faqId });
        }
      }
    };

    // 3. IntersectionObserver on [data-slot="google-form-embed"], threshold 0.3, fires once
    let observer: IntersectionObserver | null = null;
    const formElement = document.querySelector('[data-slot="google-form-embed"]');

    if (formElement && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
              if (!formViewFiredRef.current) {
                formViewFiredRef.current = true;
                trackEvent("nymbo_beta_form_view");
              }
              observer?.disconnect();
              break;
            }
          }
        },
        { threshold: 0.3 }
      );
      observer.observe(formElement);
    }

    document.addEventListener("click", handleClick);
    // Use capture phase for toggle since the toggle event does not bubble
    document.addEventListener("toggle", handleToggle, true);

    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("toggle", handleToggle, true);
      if (observer) {
        observer.disconnect();
      }
    };
  }, []);

  return null;
}
