"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { openCookieConsent } from "@/lib/consent";
import {
  ArrowLeft,
  RotateCcw,
  Mail,
  ArrowUp,
} from "lucide-react";

interface SectionLink {
  id: string;
  label: string;
}

const sectionLinks: SectionLink[] = [
  { id: "about-this-policy", label: "About this policy" },
  { id: "who-handles-payments", label: "Who handles payments" },
  { id: "14-day-refund", label: "14-day refund" },
  { id: "how-to-ask", label: "How to ask" },
  { id: "what-happens-next", label: "What happens next" },
  { id: "cancelling", label: "Cancelling" },
  { id: "deleting-your-account-or-app", label: "Deleting your account or app" },
  { id: "your-data", label: "Your data" },
  { id: "your-legal-rights", label: "Your legal rights" },
];

export default function NymboRefundPolicy() {
  const [activeSection, setActiveSection] = useState("about-this-policy");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(scrolled);
      setShowScrollTop(scrollTop > 400);

      const current = sectionLinks.reduce((currentId, section) => {
        const element = document.getElementById(section.id);
        if (!element) return currentId;
        const offset = element.getBoundingClientRect().top;
        return offset <= 160 ? section.id : currentId;
      }, "about-this-policy");

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      setActiveSection(sectionId);
      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      element.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  };

  const scrollToTop = () => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <div
      id="nymbo-launch-page"
      data-brand="nymbo"
      style={{ colorScheme: "light" }}
      className="relative min-h-screen font-['Outfit',var(--font-outfit),sans-serif] bg-[#FBF8F1] text-[#171613]"
    >
      {/* Scroll Progress Bar in NYMBO Plum */}
      <div
        className="fixed top-0 left-0 h-1 bg-[#4A2E4F] z-50 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* Architectural subtle background grid */}
      <div className="product-page-grid opacity-20" aria-hidden="true" />

      {/* Brand Ambient Glows */}
      <div
        className="product-ambient-glow top-20 -right-20 w-[500px] h-[400px] bg-[#4A2E4F]/15"
        aria-hidden="true"
      />
      <div
        className="product-ambient-glow top-1/2 -left-24 w-[460px] h-[380px] bg-[#3C5B4E]/12"
        aria-hidden="true"
      />
      <div
        className="product-ambient-glow bottom-24 right-1/4 w-[380px] h-[320px] bg-[#B5654A]/10"
        aria-hidden="true"
      />

      {/* ── TOP NAV DOCK ── */}
      <header className="relative z-20 w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-6 pb-4 flex items-center justify-between gap-3">
        <Link
          href="/nymbo"
          className="product-back-link group !bg-white/85 !text-[#171613] !border-[#4A2E4F]/20 hover:!border-[#4A2E4F] hover:!text-[#4A2E4F] !px-3 !py-1.5 sm:!px-4 sm:!py-2 text-[11px] sm:text-xs shrink-0"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
          <span>Back to NYMBO</span>
        </Link>

        <span className="nymbo-parent-endorsement !text-[#B5654A] font-mono tracking-[0.2em] sm:tracking-[0.22em] text-[10px] sm:text-xs font-bold uppercase text-right">
          An Aformix Product
        </span>
      </header>

      {/* ── MAIN CONTENT CONTAINER ── */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 relative z-10">
        {/* Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold tracking-wider uppercase bg-[#3C5B4E]/10 border border-[#3C5B4E]/30 text-[#3C5B4E] mb-4">
            <RotateCcw size={14} />
            <span>Billing &amp; Refunds</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#171613] mb-4 leading-tight">
            NYMBO Refund Policy
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mt-6 text-xs font-mono text-[#171613]/55">
            <span>Last updated: 31 December 2026</span>
          </div>
        </div>

        {/* Two-Column Layout on Desktop: Sticky Sidebar + Policy Document */}
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 lg:gap-12 items-start">
          {/* Sticky Table of Contents (Desktop) */}
          <aside className="hidden lg:block sticky top-8 p-5 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm backdrop-blur-sm">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#B5654A] mb-3">
              Table of Contents
            </h2>
            <nav className="space-y-1 text-xs">
              {sectionLinks.map((section) => (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => scrollToSection(section.id)}
                  className={`w-full text-left py-1.5 px-2 rounded-lg transition-colors cursor-pointer block truncate ${
                    activeSection === section.id
                      ? "bg-[#4A2E4F]/10 text-[#4A2E4F] font-bold"
                      : "text-[#171613]/60 hover:text-[#171613]"
                  }`}
                >
                  {section.label}
                </button>
              ))}
            </nav>

            <div className="mt-6 pt-5 border-t border-[#171613]/10 space-y-2">
              <span className="text-[11px] font-mono text-[#171613]/50 block">
                Contact
              </span>
              <a
                href="mailto:hello@aformix.com"
                className="text-xs font-bold text-[#3C5B4E] hover:underline flex items-center gap-1 font-mono"
              >
                <Mail size={12} />
                <span>hello@aformix.com</span>
              </a>
            </div>
          </aside>

          {/* Document Content */}
          <div className="space-y-10 sm:space-y-12">
            {/* About this policy */}
            <section id="about-this-policy" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613]">
                About this policy
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  NYMBO is a product of Aformix. This policy covers NYMBO Plus subscriptions. NYMBO Plus is coming soon, so you cannot buy it or be charged for it yet.
                </p>
              </div>
            </section>

            {/* Who handles payments */}
            <section id="who-handles-payments" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613]">
                Who handles payments
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders. Paddle provides all customer service inquiries and handles returns.
                </p>
              </div>
            </section>

            {/* 14-day refund */}
            <section id="14-day-refund" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613]">
                14-day refund
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  You can ask for a full refund within 14 days of a payment. This includes monthly payments, yearly payments and renewals. You do not need to give a reason.
                </p>
              </div>
            </section>

            {/* How to ask */}
            <section id="how-to-ask" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613]">
                How to ask
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  Visit{" "}
                  <a
                    href="https://paddle.net"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-[#4A2E4F] hover:text-[#3C5B4E] font-medium"
                  >
                    https://paddle.net
                  </a>
                  , or email{" "}
                  <a
                    href="mailto:hello@aformix.com"
                    className="underline text-[#4A2E4F] hover:text-[#3C5B4E] font-mono"
                  >
                    hello@aformix.com
                  </a>
                  . Include the email address you used to pay, the payment date and your receipt number if you have it.
                </p>
              </div>
            </section>

            {/* What happens next */}
            <section id="what-happens-next" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613]">
                What happens next
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  Approved refunds usually go back to your original payment method. Your bank or card company decides how long it takes to appear. Plus access ends after a refund.
                </p>
              </div>
            </section>

            {/* Cancelling */}
            <section id="cancelling" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613]">
                Cancelling
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  You can cancel at any time so your subscription does not renew. Cancelling is different from asking for a refund. After you cancel, Plus stays active until the end of the paid period.
                </p>
              </div>
            </section>

            {/* Deleting your account or app */}
            <section id="deleting-your-account-or-app" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613]">
                Deleting your account or app
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  Removing the app does not cancel a subscription. Cancel it before you delete your account.
                </p>
              </div>
            </section>

            {/* Your data */}
            <section id="your-data" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613]">
                Your data
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  A refund or cancellation does not delete your household data. Free plan limits apply again.
                </p>
              </div>
            </section>

            {/* Your legal rights */}
            <section id="your-legal-rights" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613]">
                Your legal rights
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  This policy does not reduce any rights you have under the law where you live.
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Floating Scroll to Top Button with Reduced-Motion Support */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-[#4A2E4F] text-[#F7F3E8] shadow-lg hover:bg-[#3C5B4E] transition-all cursor-pointer"
          aria-label="Scroll to top"
        >
          <ArrowUp size={16} />
        </button>
      )}

      {/* ── FOOTER ── */}
      <footer className="relative z-20 w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-8 border-t border-[#171613]/10 text-xs font-mono text-[#171613]/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1">
          <span>© 2026 Aformix. All rights reserved.</span>
          <span>•</span>
          <Link href="/nymbo" className="hover:underline text-[#4A2E4F]">
            NYMBO Home
          </Link>
          <span>•</span>
          <Link href="/nymbo/privacy-policy" className="hover:underline text-[#4A2E4F]">
            Privacy Policy
          </Link>
          <span>•</span>
          <Link href="/nymbo/terms" className="hover:underline text-[#4A2E4F]">
            Terms of Service
          </Link>
          <span>•</span>
          <button
            type="button"
            onClick={openCookieConsent}
            className="hover:underline text-[#4A2E4F] cursor-pointer bg-transparent border-0 p-0 font-inherit"
          >
            Cookie settings
          </button>
        </div>
        <span className="text-[11px] text-[#171613]/40">
          NYMBO Refund Policy · Built under the Aformix Brand
        </span>
      </footer>
    </div>
  );
}
