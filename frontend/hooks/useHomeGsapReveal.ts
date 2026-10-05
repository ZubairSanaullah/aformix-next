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

      // ── 1. PRODUCTS SECTION ──────────────────────────────────
      const productsHeader = container.querySelector("#products .section-header-reveal");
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
        container.querySelectorAll("#products .card-premium")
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

      // ── 2. PORTFOLIO SECTION ─────────────────────────────────
      const portfolioHeader = container.querySelector("#portfolio .section-header-reveal");
      if (portfolioHeader) {
        gsap.fromTo(
          portfolioHeader.children,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: easeOut,
            scrollTrigger: {
              trigger: "#portfolio",
              start: "top 80%",
              once: true,
            },
          }
        );
      }

      const portfolioCards = gsap.utils.toArray<HTMLElement>(
        container.querySelectorAll("#portfolio-grid > article")
      );
      if (portfolioCards.length > 0) {
        gsap.fromTo(
          portfolioCards,
          { y: 52, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.85,
            stagger: 0.14,
            ease: easeOut,
            scrollTrigger: {
              trigger: "#portfolio-grid",
              start: "top 80%",
              once: true,
            },
          }
        );
      }

      const portfolioFooter = container.querySelector("#portfolio .portfolio-footer-reveal");
      if (portfolioFooter) {
        gsap.fromTo(
          portfolioFooter.children,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: portfolioFooter,
              start: "top 90%",
              once: true,
            },
          }
        );
      }

      // ── 3. PRICING / WAYS TO WORK SECTION ────────────────────
      const pricingHeader = container.querySelector("#pricing .section-header-reveal");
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
        container.querySelectorAll("#pricing article")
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

      const pricingBrowse = container.querySelector("#pricing .pricing-browse-reveal");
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

      // ── 4. ABOUT SECTION ─────────────────────────────────────
      const aboutContent = container.querySelector("#about .about-content-reveal");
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

      // ── 5. TECH MARQUEE SECTION ──────────────────────────────
      const techSection = container.querySelector("#tech-stack");
      if (techSection) {
        const techHeading = techSection.querySelector("h2");
        const techMarquee = techSection.querySelector(".animate-marquee");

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
                trigger: techSection,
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
                trigger: techSection,
                start: "top 80%",
                once: true,
              },
            }
          );
        }
      }

      // ── 6. SECTION DIVIDERS ──────────────────────────────────
      const dividers = gsap.utils.toArray<HTMLElement>(
        container.querySelectorAll(".home-divider")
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

      // Refresh ScrollTrigger once after initial layout mounts
      ScrollTrigger.refresh();
    },
    { scope: containerRef }
  );
}
export default useHomeGsapReveal;
