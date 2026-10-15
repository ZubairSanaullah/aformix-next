"use client";

import { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function useHomeGsapReveal(containerRef: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      // Honor user's motion preferences
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) {
        return;
      }

      // Signal that GSAP is controlling reveals to prevent conflicting CSS transitions
      container.classList.add("gsap-reveal-active");

      // Shared easing
      const easeOut = "power3.out";

      let isCleanedUp = false;
      let observer: IntersectionObserver | null = null;
      const initializedSections = new Set<string>();
      const sectionContexts: ReturnType<typeof gsap.context>[] = [];

      // Section initializers preserving 100% of existing animation parameters
      const sectionHandlers: Record<string, (el: HTMLElement) => void> = {
        products: (el) => {
          const productsHeader = el.querySelector(".section-header-reveal");
          if (productsHeader) {
            gsap.fromTo(
              productsHeader.children,
              { y: 32, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.75,
                stagger: 0.12,
                ease: easeOut,
                scrollTrigger: {
                  trigger: "#products",
                  start: "top 80%",
                  once: true,
                },
              }
            );
          }

          const productCards = gsap.utils.toArray<HTMLElement>(
            el.querySelectorAll(".card-premium")
          );
          if (productCards.length > 0) {
            gsap.fromTo(
              productCards,
              { y: 48, opacity: 0, scale: 0.98 },
              {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.85,
                stagger: 0.16,
                ease: easeOut,
                scrollTrigger: {
                  trigger: "#products .grid",
                  start: "top 82%",
                  once: true,
                },
              }
            );
          }

          const dividers = gsap.utils.toArray<HTMLElement>(
            el.querySelectorAll(".home-divider")
          );
          dividers.forEach((divider) => {
            gsap.fromTo(
              divider,
              { scaleX: 0, opacity: 0 },
              {
                scaleX: 1,
                opacity: 1,
                duration: 0.85,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: divider,
                  start: "top 92%",
                  once: true,
                },
              }
            );
          });
        },

        pricing: (el) => {
          const pricingHeader = el.querySelector(".section-header-reveal");
          if (pricingHeader) {
            gsap.fromTo(
              pricingHeader.children,
              { y: 32, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.75,
                stagger: 0.12,
                ease: easeOut,
                scrollTrigger: {
                  trigger: "#pricing",
                  start: "top 80%",
                  once: true,
                },
              }
            );
          }

          const pricingCards = gsap.utils.toArray<HTMLElement>(
            el.querySelectorAll("article")
          );
          if (pricingCards.length > 0) {
            gsap.fromTo(
              pricingCards,
              { y: 52, opacity: 0, scale: 0.97 },
              {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.85,
                stagger: 0.16,
                ease: easeOut,
                scrollTrigger: {
                  trigger: "#pricing .grid",
                  start: "top 82%",
                  once: true,
                },
              }
            );
          }

          const pricingBrowse = el.querySelector(".pricing-browse-reveal");
          if (pricingBrowse) {
            gsap.fromTo(
              pricingBrowse,
              { y: 20, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.6,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: pricingBrowse,
                  start: "top 90%",
                  once: true,
                },
              }
            );
          }

          const dividers = gsap.utils.toArray<HTMLElement>(
            el.querySelectorAll(".home-divider")
          );
          dividers.forEach((divider) => {
            gsap.fromTo(
              divider,
              { scaleX: 0, opacity: 0 },
              {
                scaleX: 1,
                opacity: 1,
                duration: 0.85,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: divider,
                  start: "top 92%",
                  once: true,
                },
              }
            );
          });
        },

        about: (el) => {
          const aboutContent = el.querySelector(".about-content-reveal");
          if (aboutContent) {
            gsap.fromTo(
              aboutContent.children,
              { y: 32, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.75,
                stagger: 0.12,
                ease: easeOut,
                scrollTrigger: {
                  trigger: "#about",
                  start: "top 80%",
                  once: true,
                },
              }
            );
          }

          const dividers = gsap.utils.toArray<HTMLElement>(
            el.querySelectorAll(".home-divider")
          );
          dividers.forEach((divider) => {
            gsap.fromTo(
              divider,
              { scaleX: 0, opacity: 0 },
              {
                scaleX: 1,
                opacity: 1,
                duration: 0.85,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: divider,
                  start: "top 92%",
                  once: true,
                },
              }
            );
          });
        },

        "tech-stack": (el) => {
          const techHeading = el.querySelector("h2");
          const techMarquee = el.querySelector(".animate-marquee");

          if (techHeading) {
            gsap.fromTo(
              techHeading,
              { y: 28, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.7,
                ease: easeOut,
                scrollTrigger: {
                  trigger: el,
                  start: "top 82%",
                  once: true,
                },
              }
            );
          }

          if (techMarquee) {
            gsap.fromTo(
              techMarquee,
              { opacity: 0, scale: 0.96 },
              {
                opacity: 1,
                scale: 1,
                duration: 0.85,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: el,
                  start: "top 80%",
                  once: true,
                },
              }
            );
          }

          const dividers = gsap.utils.toArray<HTMLElement>(
            el.querySelectorAll(".home-divider")
          );
          dividers.forEach((divider) => {
            gsap.fromTo(
              divider,
              { scaleX: 0, opacity: 0 },
              {
                scaleX: 1,
                opacity: 1,
                duration: 0.85,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: divider,
                  start: "top 92%",
                  once: true,
                },
              }
            );
          });
        },
      };

      // TDZ-safe section initialization with isolated failure recovery
      const initSection = (id: string, el: HTMLElement) => {
        if (initializedSections.has(id)) return;
        initializedSections.add(id);

        const subCtx = gsap.context(() => {}, el);

        try {
          subCtx.add(() => {
            sectionHandlers[id]?.(el);
          });
          sectionContexts.push(subCtx);
        } catch (err) {
          console.error(`Error initializing section reveals for #${id}:`, err);
          subCtx.revert();
        }
      };

      // Branch A: Fallback for environments lacking IntersectionObserver
      if (!("IntersectionObserver" in window)) {
        Object.keys(sectionHandlers).forEach((id) => {
          const el = container.querySelector<HTMLElement>(`#${id}`);
          if (el) initSection(id, el);
        });
      } else {
        // Branch B: Deterministic synchronous initialization for initial URL hash
        const initialHash =
          typeof window !== "undefined" ? window.location.hash.slice(1) : "";
        if (initialHash && sectionHandlers[initialHash]) {
          const targetEl = container.querySelector<HTMLElement>(`#${initialHash}`);
          if (targetEl) initSection(initialHash, targetEl);
        }

        // Viewport proximity observation
        observer = new IntersectionObserver(
          (entries, obs) => {
            if (isCleanedUp) return;

            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                const el = entry.target as HTMLElement;
                const id = el.id;
                if (sectionHandlers[id]) {
                  initSection(id, el);
                  obs.unobserve(el);
                }
              }
            });
          },
          { rootMargin: "200px 0px 200px 0px" }
        );

        // Observe only remaining uninitialized sections
        Object.keys(sectionHandlers).forEach((id) => {
          if (!initializedSections.has(id)) {
            const el = container.querySelector<HTMLElement>(`#${id}`);
            if (el) observer?.observe(el);
          }
        });
      }

      // Unified single cleanup function for both branches
      return () => {
        isCleanedUp = true;
        observer?.disconnect();
        sectionContexts.forEach((ctx) => ctx.revert());
        container.classList.remove("gsap-reveal-active");
      };
    },
    { scope: containerRef }
  );
}

export default useHomeGsapReveal;
