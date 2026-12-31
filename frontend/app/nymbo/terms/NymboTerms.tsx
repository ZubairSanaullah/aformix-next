"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { openCookieConsent } from "@/lib/consent";
import {
  ArrowLeft,
  FileText,
  Mail,
  ArrowUp,
} from "lucide-react";

interface SectionLink {
  id: string;
  label: string;
}

const sectionLinks: SectionLink[] = [
  { id: "who-we-are", label: "1. Who we are" },
  { id: "the-service", label: "2. The service" },
  { id: "who-can-use-nymbo", label: "3. Who can use NYMBO" },
  { id: "your-account", label: "4. Your account" },
  { id: "households-and-sharing", label: "5. Households and sharing" },
  { id: "acceptable-use", label: "6. Acceptable use" },
  { id: "nymbo-plus", label: "7. NYMBO Plus (coming soon)" },
  { id: "payments", label: "8. Payments" },
  { id: "renewal-and-cancelling", label: "9. Renewal and cancelling" },
  { id: "refunds", label: "10. Refunds" },
  { id: "ownership", label: "11. Ownership" },
  { id: "privacy", label: "12. Privacy" },
  { id: "ending-access", label: "13. Ending access" },
  { id: "changes", label: "14. Changes" },
  { id: "liability", label: "15. Liability" },
  { id: "law-and-contact", label: "16. Law and contact" },
];

export default function NymboTerms() {
  const [activeSection, setActiveSection] = useState("who-we-are");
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
      }, "who-we-are");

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
            <FileText size={14} />
            <span>Legal &amp; Terms</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#171613] mb-4 leading-tight">
            NYMBO Terms of Service
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mt-6 text-xs font-mono text-[#171613]/55">
            <span>Last updated: 31 December 2026</span>
          </div>
        </div>

        {/* Two-Column Layout on Desktop: Sticky Sidebar + Terms Document */}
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
            {/* 1. Who we are */}
            <section id="who-we-are" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] flex items-center gap-2">
                <span className="text-[#4A2E4F]">1.</span>
                Who we are
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  NYMBO is run by Zubair Sanaullah, trading as Aformix, based in Lahore, Pakistan. In these terms, &quot;we&quot; means Aformix and &quot;you&quot; means the person using NYMBO. By creating an account or using NYMBO, you agree to these terms. If you do not agree, please do not use the app.
                </p>
              </div>
            </section>

            {/* 2. The service */}
            <section id="the-service" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] flex items-center gap-2">
                <span className="text-[#4A2E4F]">2.</span>
                The service
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  NYMBO is a household management app. It helps you organise chores, bills, renewals, important dates, records and reminders with your household. NYMBO is in public beta. It may have bugs, crash or lose data, and features may change or be removed. Keep your own copy of important files. Do not rely only on NYMBO reminders for urgent payments or deadlines.
                </p>
              </div>
            </section>

            {/* 3. Who can use NYMBO */}
            <section id="who-can-use-nymbo" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] flex items-center gap-2">
                <span className="text-[#4A2E4F]">3.</span>
                Who can use NYMBO
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  NYMBO is made for adults who manage a home. It is not for children under 13, or under 16 where local law requires it.
                </p>
              </div>
            </section>

            {/* 4. Your account */}
            <section id="your-account" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] flex items-center gap-2">
                <span className="text-[#4A2E4F]">4.</span>
                Your account
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  Give correct information and keep your password safe. Tell us if you think someone else is using your account. You are responsible for activity on your account.
                </p>
              </div>
            </section>

            {/* 5. Households and sharing */}
            <section id="households-and-sharing" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] flex items-center gap-2">
                <span className="text-[#4A2E4F]">5.</span>
                Households and sharing
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  Members of a household can see its shared chores, bills, records, files and activity. Invite only people you trust. Before adding other people&apos;s information, make sure you are allowed to share it.
                </p>
              </div>
            </section>

            {/* 6. Acceptable use */}
            <section id="acceptable-use" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] flex items-center gap-2">
                <span className="text-[#4A2E4F]">6.</span>
                Acceptable use
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  Do not use NYMBO for anything illegal or harmful. Do not upload malware or content you have no right to use. Do not try to break into our systems, access another household or overload the service.
                </p>
              </div>
            </section>

            {/* 7. NYMBO Plus (coming soon) */}
            <section id="nymbo-plus" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] flex items-center gap-2">
                <span className="text-[#4A2E4F]">7.</span>
                NYMBO Plus (coming soon)
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  Planned price: $3.99 per month or $29.99 per year. Plus gives a household up to 10 members (Free: 2), 500 MiB of storage (Free: 25 MiB) and custom reminder times. When a household reaches its storage limit, new uploads are blocked. You cannot buy Plus yet.
                </p>
              </div>
            </section>

            {/* 8. Payments */}
            <section id="payments" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] flex items-center gap-2">
                <span className="text-[#4A2E4F]">8.</span>
                Payments
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders. Paddle provides all customer service inquiries and handles returns. Taxes may apply based on where you live. The final amount is shown at checkout.
                </p>
              </div>
            </section>

            {/* 9. Renewal and cancelling */}
            <section id="renewal-and-cancelling" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] flex items-center gap-2">
                <span className="text-[#4A2E4F]">9.</span>
                Renewal and cancelling
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  Subscriptions renew automatically until cancelled. You can cancel at any time to stop the next payment. Plus stays active until the end of the paid period.
                </p>
              </div>
            </section>

            {/* 10. Refunds */}
            <section id="refunds" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] flex items-center gap-2">
                <span className="text-[#4A2E4F]">10.</span>
                Refunds
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  You can ask for a refund within 14 days of a payment. See the{" "}
                  <Link
                    href="/nymbo/refund-policy"
                    className="underline text-[#4A2E4F] hover:text-[#3C5B4E] font-medium"
                  >
                    NYMBO Refund Policy
                  </Link>{" "}
                  for details.
                </p>
              </div>
            </section>

            {/* 11. Ownership */}
            <section id="ownership" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] flex items-center gap-2">
                <span className="text-[#4A2E4F]">11.</span>
                Ownership
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  Your content stays yours. You allow us to store and process it only to run NYMBO for you and your household. The NYMBO app, design and brand belong to Aformix.
                </p>
              </div>
            </section>

            {/* 12. Privacy */}
            <section id="privacy" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] flex items-center gap-2">
                <span className="text-[#4A2E4F]">12.</span>
                Privacy
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  The{" "}
                  <Link
                    href="/nymbo/privacy-policy"
                    className="underline text-[#4A2E4F] hover:text-[#3C5B4E] font-medium"
                  >
                    NYMBO Privacy Policy
                  </Link>{" "}
                  explains what data we collect and how we use it.
                </p>
              </div>
            </section>

            {/* 13. Ending access */}
            <section id="ending-access" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] flex items-center gap-2">
                <span className="text-[#4A2E4F]">13.</span>
                Ending access
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  You can delete your account in the app. If your household has other members and you are its only owner, transfer ownership first. We may suspend accounts that break these terms or put others at risk.
                </p>
              </div>
            </section>

            {/* 14. Changes */}
            <section id="changes" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] flex items-center gap-2">
                <span className="text-[#4A2E4F]">14.</span>
                Changes
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  We may update these terms as NYMBO grows. The date at the top shows the latest version. If a change is important, we will try to tell you before it applies.
                </p>
              </div>
            </section>

            {/* 15. Liability */}
            <section id="liability" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] flex items-center gap-2">
                <span className="text-[#4A2E4F]">15.</span>
                Liability
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  NYMBO is provided &quot;as is&quot;. As far as the law allows, we do not promise it will always be available or free of errors, and we are not responsible for indirect losses. Your legal rights are not removed.
                </p>
              </div>
            </section>

            {/* 16. Law and contact */}
            <section id="law-and-contact" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] flex items-center gap-2">
                <span className="text-[#4A2E4F]">16.</span>
                Law and contact
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 border border-[#171613]/10 shadow-sm text-sm sm:text-base leading-relaxed text-[#171613]/80">
                <p>
                  The laws of Pakistan apply. This does not remove consumer rights where you live. Email:{" "}
                  <a
                    href="mailto:hello@aformix.com"
                    className="underline text-[#4A2E4F] hover:text-[#3C5B4E] font-mono"
                  >
                    hello@aformix.com
                  </a>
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
          <Link href="/nymbo/refund-policy" className="hover:underline text-[#4A2E4F]">
            Refund Policy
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
          NYMBO Terms · Built under the Aformix Brand
        </span>
      </footer>
    </div>
  );
}
