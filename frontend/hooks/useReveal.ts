"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const useReveal = (selector = ".reveal", rootMargin = "0px 0px -8% 0px", trigger?: any) => {
  const pathname = usePathname();

  useEffect(() => {
    // Fallback: if IntersectionObserver is unavailable, reveal everything
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll<HTMLElement>(selector).forEach((el) => el.classList.add("reveal-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin,
      }
    );

    const observeElements = () => {
      const elements = document.querySelectorAll<HTMLElement>(selector);
      elements.forEach((el) => {
        if (!el.classList.contains("reveal-visible")) {
          observer.observe(el);
        }
      });
    };

    observeElements();

    let mutationObserver: MutationObserver | null = null;
    if ("MutationObserver" in window) {
      mutationObserver = new MutationObserver(() => {
        observeElements();
      });
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    // Fallback: if for any reason IntersectionObserver didn't run,
    // ensure reveal elements are visible after a short delay to avoid blank sections.
    const fallbackTimer = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
        if (!el.classList.contains("reveal-visible")) {
          el.classList.add("reveal-visible");
          try {
            observer.unobserve(el);
          } catch (e) {
            // ignore
          }
        }
      });
    }, 1000);

    return () => {
      observer.disconnect();
      mutationObserver?.disconnect();
      clearTimeout(fallbackTimer);
    };
  }, [selector, rootMargin, pathname, trigger]);
};

export default useReveal;
