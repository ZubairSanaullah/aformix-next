"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { openCookieConsent } from "@/lib/consent";
import {
  ArrowLeft,
  ShieldCheck,
  Mail,
  Copy,
  Check,
  ArrowUp,
} from "lucide-react";

interface SectionLink {
  id: string;
  label: string;
}

const sectionLinks: SectionLink[] = [
  { id: "overview", label: "1. Overview & Scope" },
  { id: "data-collected", label: "2. Information We Collect" },
  { id: "no-tracking", label: "3. Telemetry & No-Sale Policy" },
  { id: "household-sharing", label: "4. Household Data Boundaries" },
  { id: "attachments-security", label: "5. Storage & Signed URLs" },
  { id: "notifications", label: "6. Push Tokens & Alerts" },
  { id: "service-providers", label: "7. Third-Party Infrastructure" },
  { id: "retention-deletion", label: "8. Retention & Deletion" },
  { id: "children", label: "9. Age Restrictions" },
  { id: "user-rights", label: "10. User Rights & Contact" },
  { id: "governance-notes", label: "11. Governance Disclosures" },
];

const primaryContactEmail = "contact@aformix.com";
const generalContactEmail = "hello@aformix.com";

export default function NymboPrivacyPolicy() {
  const [activeSection, setActiveSection] = useState("overview");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [copied, setCopied] = useState(false);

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
      }, "overview");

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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(primaryContactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <div
      id="nymbo-launch-page"
      data-brand="nymbo"
      className="relative min-h-screen font-['Outfit',var(--font-outfit),sans-serif] bg-[#FBF8F1] dark:bg-[#121115] text-[#171613] dark:text-[#F7F3E8] transition-colors duration-300"
    >
      {/* Scroll Progress Bar in NYMBO Plum */}
      <div
        className="fixed top-0 left-0 h-1 bg-[#4A2E4F] dark:bg-[#E8BDDF] z-50 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* Architectural subtle background grid */}
      <div className="product-page-grid opacity-20 dark:opacity-10" aria-hidden="true" />

      {/* Brand Ambient Glows */}
      <div
        className="product-ambient-glow top-20 -right-20 w-[500px] h-[400px] bg-[#4A2E4F]/15 dark:bg-[#4A2E4F]/25"
        aria-hidden="true"
      />
      <div
        className="product-ambient-glow top-1/2 -left-24 w-[460px] h-[380px] bg-[#3C5B4E]/12 dark:bg-[#3C5B4E]/20"
        aria-hidden="true"
      />
      <div
        className="product-ambient-glow bottom-24 right-1/4 w-[380px] h-[320px] bg-[#B5654A]/10 dark:bg-[#B5654A]/15"
        aria-hidden="true"
      />

      {/* ── TOP NAV DOCK ── */}
      <header className="relative z-20 w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-6 pb-4 flex items-center justify-between gap-3">
        <Link
          href="/nymbo"
          className="product-back-link group !border-[#4A2E4F]/20 hover:!border-[#4A2E4F] hover:!text-[#4A2E4F] dark:hover:!text-[#E8BDDF] !px-3 !py-1.5 sm:!px-4 sm:!py-2 text-[11px] sm:text-xs shrink-0"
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
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold tracking-wider uppercase bg-[#3C5B4E]/10 dark:bg-[#3C5B4E]/25 border border-[#3C5B4E]/30 text-[#3C5B4E] dark:text-[#9EC4AF] mb-4">
            <ShieldCheck size={14} />
            <span>Data Safety &amp; Governance</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#171613] dark:text-[#F7F3E8] mb-4 leading-tight">
            NYMBO Privacy Policy
          </h1>

          <p className="text-sm sm:text-base text-[#171613]/70 dark:text-[#F7F3E8]/75 leading-relaxed">
            NYMBO is a household organizer application developed under the Aformix brand. This policy explains how your household data, recurring commitments, attachments, and notification preferences are handled across the NYMBO mobile application and supporting cloud infrastructure.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mt-6 text-xs font-mono text-[#171613]/55 dark:text-[#F7F3E8]/55">
            <span>Effective Date: 26 October 2026</span>
            <span>•</span>
            <span>Version: 1.0</span>
          </div>
        </div>

        {/* Two-Column Layout on Desktop: Sticky Sidebar + Policy Document */}
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 lg:gap-12 items-start">
          {/* Sticky Table of Contents (Desktop) */}
          <aside className="hidden lg:block sticky top-8 p-5 rounded-2xl bg-white/70 dark:bg-[#18161D]/80 border border-[#171613]/10 dark:border-white/10 shadow-sm backdrop-blur-sm">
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
                      ? "bg-[#4A2E4F]/10 dark:bg-[#4A2E4F]/30 text-[#4A2E4F] dark:text-[#E8BDDF] font-bold"
                      : "text-[#171613]/60 dark:text-[#F7F3E8]/60 hover:text-[#171613] dark:hover:text-[#F7F3E8]"
                  }`}
                >
                  {section.label}
                </button>
              ))}
            </nav>

            <div className="mt-6 pt-5 border-t border-[#171613]/10 dark:border-white/10 space-y-2">
              <span className="text-[11px] font-mono text-[#171613]/50 dark:text-[#F7F3E8]/50 block">
                Privacy Inquiries
              </span>
              <a
                href={`mailto:${primaryContactEmail}`}
                className="text-xs font-bold text-[#3C5B4E] dark:text-[#9EC4AF] hover:underline flex items-center gap-1"
              >
                <Mail size={12} />
                <span>{primaryContactEmail}</span>
              </a>
              <span className="text-[11px] font-mono text-[#171613]/50 dark:text-[#F7F3E8]/50 block pt-1">
                General Inquiries
              </span>
              <a
                href={`mailto:${generalContactEmail}`}
                className="text-xs text-[#171613]/70 dark:text-[#F7F3E8]/70 hover:underline flex items-center gap-1 font-mono"
              >
                <Mail size={12} />
                <span>{generalContactEmail}</span>
              </a>
            </div>
          </aside>

          {/* Document Content */}
          <div className="space-y-10 sm:space-y-12">
            {/* 1. Overview & Scope */}
            <section id="overview" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] dark:text-[#F7F3E8] flex items-center gap-2">
                <span className="text-[#4A2E4F] dark:text-[#E8BDDF]">1.</span>
                Overview &amp; Scope
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 dark:bg-[#18161D]/80 border border-[#171613]/10 dark:border-white/10 shadow-sm space-y-3.5 text-sm sm:text-base leading-relaxed text-[#171613]/80 dark:text-[#F7F3E8]/80">
                <p>
                  This Privacy Policy governs the NYMBO mobile application (with public Android release Syncing Soon) and its associated cloud synchronization services provided under the Aformix brand (&ldquo;Aformix&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;).
                </p>
                <p>
                  <strong>Platform Distinction:</strong> This policy specifically describes data practices within the NYMBO mobile application and its backend APIs. General browsing on the public Aformix marketing website (<Link href="/" className="underline hover:text-[#4A2E4F] dark:hover:text-[#E8BDDF]">www.aformix.com</Link>) remains governed by the <Link href="/privacy-policy" className="underline hover:text-[#4A2E4F] dark:hover:text-[#E8BDDF]">Aformix Corporate Privacy Policy</Link>.
                </p>
              </div>
            </section>

            {/* 2. Information We Collect */}
            <section id="data-collected" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] dark:text-[#F7F3E8] flex items-center gap-2">
                <span className="text-[#4A2E4F] dark:text-[#E8BDDF]">2.</span>
                Information We Collect
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 dark:bg-[#18161D]/80 border border-[#171613]/10 dark:border-white/10 shadow-sm space-y-4 text-sm sm:text-base leading-relaxed text-[#171613]/80 dark:text-[#F7F3E8]/80">
                <p>
                  NYMBO collects information strictly necessary to organize domestic commitments and coordinate schedules among household members:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong>Account Credentials:</strong> When you register with an email and password, we store your email address, an optional display name, and a salted cryptographic password hash (bcrypt with 12 rounds). Plaintext passwords are never accessible to our systems or stored in our database.
                  </li>
                  <li>
                    <strong>Google Sign-In:</strong> If you authenticate via Google OAuth 2.0, we receive your Google account ID (<code className="text-xs bg-[#171613]/5 dark:bg-white/10 px-1 py-0.5 rounded font-mono">sub</code>), verified email address, display name, and avatar image URL. We do not request or access your contacts, emails, or Google Drive files.
                  </li>
                  <li>
                    <strong>Household Coordination Data:</strong> Household names, timezone settings, and membership roles (Owner vs Member).
                  </li>
                  <li>
                    <strong>Responsibilities &amp; Chores:</strong> Titles, descriptions, due dates, monetary amounts (e.g. for bills), recurrence rules, categories, assigned household members, completion status, and dismissals.
                  </li>
                  <li>
                    <strong>Important Dates &amp; Milestones:</strong> Custom dates, domestic milestones, and event descriptions.
                  </li>
                  <li>
                    <strong>Document Attachments (Records):</strong> Optional photos or document files (warranties, appliance manuals, policy receipts) uploaded and attached to household records.
                  </li>
                  <li>
                    <strong>Push Notification Device Tokens:</strong> Expo Push Tokens (<code className="text-xs bg-[#171613]/5 dark:bg-white/10 px-1 py-0.5 rounded font-mono">ExponentPushToken[...]</code>) required to deliver chore reminders and due-date alerts to your device.
                  </li>
                </ul>
              </div>
            </section>

            {/* 3. Telemetry & No-Sale Policy */}
            <section id="no-tracking" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] dark:text-[#F7F3E8] flex items-center gap-2">
                <span className="text-[#4A2E4F] dark:text-[#E8BDDF]">3.</span>
                App Telemetry, Tracking &amp; No-Sale Policy
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 dark:bg-[#18161D]/80 border border-[#171613]/10 dark:border-white/10 shadow-sm space-y-3.5 text-sm sm:text-base leading-relaxed text-[#171613]/80 dark:text-[#F7F3E8]/80">
                <div className="p-4 rounded-xl bg-[#3C5B4E]/10 dark:bg-[#3C5B4E]/20 border border-[#3C5B4E]/30 text-xs sm:text-sm text-[#3C5B4E] dark:text-[#9EC4AF] flex items-start gap-3">
                  <ShieldCheck size={18} className="shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-bold mb-0.5">Mobile Application Dependency Audit (Verified):</strong>
                    The NYMBO mobile application codebase contains <strong>zero third-party advertising SDKs and zero third-party behavioral analytics trackers</strong>. There is no Firebase Analytics, Sentry, PostHog, Meta Pixel, Mixpanel, or AdMob library embedded in the mobile package.
                  </div>
                </div>
                <p>
                  <strong>Pre-Login Privacy:</strong> Launching the NYMBO app initiates zero background network requests or tracking beacons prior to user-initiated authentication. The welcome splash screen plays a local bundled media asset without connecting to external servers.
                </p>
                <p>
                  <strong>Security Rate Limiting:</strong> On public authentication endpoints, our server logs transient client IP addresses for the purpose of rate limiting automated requests and brute-force attempts (such as 10 to 20 attempts per sliding window depending on the endpoint). These transient counters are stored in our application database and are not combined with user profiles or shared externally.
                </p>
                <div className="p-4 rounded-xl bg-[#4A2E4F]/5 dark:bg-[#4A2E4F]/20 border border-[#4A2E4F]/20 dark:border-[#E8BDDF]/20 text-xs sm:text-sm text-[#171613]/85 dark:text-[#F7F3E8]/90">
                  <strong className="block font-bold text-[#4A2E4F] dark:text-[#E8BDDF] mb-1">
                    No Sale of Personal Information
                  </strong>
                  <p className="leading-relaxed">
                    We do not sell personal data, trade user information for monetary consideration, or disclose personal records to data brokers or third parties for cross-context behavioral advertising. Cloud infrastructure providers (such as database, push notification, and email delivery vendors) receive data solely to transmit communications and host application functionality.
                  </p>
                </div>
              </div>
            </section>

            {/* 4. Household Data Boundaries */}
            <section id="household-sharing" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] dark:text-[#F7F3E8] flex items-center gap-2">
                <span className="text-[#4A2E4F] dark:text-[#E8BDDF]">4.</span>
                Household Sharing &amp; Privacy Boundaries
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 dark:bg-[#18161D]/80 border border-[#171613]/10 dark:border-white/10 shadow-sm space-y-3.5 text-sm sm:text-base leading-relaxed text-[#171613]/80 dark:text-[#F7F3E8]/80">
                <p>
                  NYMBO is built for collaboration among household members:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong>Shared Household Visibility:</strong> When you join a household, all members of that household can view shared chores, bills, renewals, records, attachments, and the chronological activity feed.
                  </li>
                  <li>
                    <strong>Cross-Household Isolation:</strong> All records are strictly segregated by a unique household identifier (<code className="text-xs bg-[#171613]/5 dark:bg-white/10 px-1 py-0.5 rounded font-mono">householdId</code>). To protect against resource discovery, any attempt to access an item belonging to another household returns an HTTP 404 (Not Found) rather than 403 (Forbidden).
                  </li>
                  <li>
                    <strong>Invitation Privacy:</strong> Household invitations are issued via single-use, cryptographically hashed tokens sent to the invitee&apos;s email address. Unclaimed invitations expire after 7 days.
                  </li>
                </ul>
              </div>
            </section>

            {/* 5. Storage & Signed URLs */}
            <section id="attachments-security" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] dark:text-[#F7F3E8] flex items-center gap-2">
                <span className="text-[#4A2E4F] dark:text-[#E8BDDF]">5.</span>
                Storage &amp; Access-Mediated Signed URLs
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 dark:bg-[#18161D]/80 border border-[#171613]/10 dark:border-white/10 shadow-sm space-y-3.5 text-sm sm:text-base leading-relaxed text-[#171613]/80 dark:text-[#F7F3E8]/80">
                <p>
                  When you attach receipts, appliance manuals, or domestic warranties to a NYMBO record:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong>Private Storage Buckets:</strong> File attachments are stored in an access-restricted private storage bucket (<code className="text-xs bg-[#171613]/5 dark:bg-white/10 px-1 py-0.5 rounded font-mono">records</code>) on Supabase Storage with provider-managed volume encryption at rest.
                  </li>
                  <li>
                    <strong>Zero Public URLs:</strong> Files are never assigned public or permanent URLs. File retrieval requires authenticated membership in the household and generates a time-limited signed URL that strictly expires after <strong>300 seconds (5 minutes)</strong>.
                  </li>
                  <li>
                    <strong>Attachment Deletion:</strong> When an individual record is deleted, its file object is deleted from the storage bucket. When a household is deleted, associated storage attachments under that household are cleared before the household is removed.
                  </li>
                </ul>
              </div>
            </section>

            {/* 6. Push Tokens & Alerts */}
            <section id="notifications" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] dark:text-[#F7F3E8] flex items-center gap-2">
                <span className="text-[#4A2E4F] dark:text-[#E8BDDF]">6.</span>
                Push Tokens &amp; Notification Preferences
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 dark:bg-[#18161D]/80 border border-[#171613]/10 dark:border-white/10 shadow-sm space-y-3.5 text-sm sm:text-base leading-relaxed text-[#171613]/80 dark:text-[#F7F3E8]/80">
                <p>
                  NYMBO delivers chore alerts and due date reminders:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong>Device Permission:</strong> On Android 13+, the app requests the standard runtime notification permission (<code className="text-xs bg-[#171613]/5 dark:bg-white/10 px-1 py-0.5 rounded font-mono">POST_NOTIFICATIONS</code>). You can revoke this permission at any time in device system settings.
                  </li>
                  <li>
                    <strong>Quiet Hours &amp; Muting:</strong> You can configure quiet hours and toggle global notifications off in your NYMBO account settings. During quiet hours, non-urgent alerts are suppressed.
                  </li>
                  <li>
                    <strong>Delivery Channel:</strong> Push notifications are routed through Expo Application Services (EAS / 650 Industries) to your device.
                  </li>
                </ul>
              </div>
            </section>

            {/* 7. Third-Party Infrastructure */}
            <section id="service-providers" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] dark:text-[#F7F3E8] flex items-center gap-2">
                <span className="text-[#4A2E4F] dark:text-[#E8BDDF]">7.</span>
                Third-Party Service Providers
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 dark:bg-[#18161D]/80 border border-[#171613]/10 dark:border-white/10 shadow-sm space-y-4 text-sm sm:text-base leading-relaxed text-[#171613]/80 dark:text-[#F7F3E8]/80">
                <p>
                  We partner with select cloud infrastructure vendors to securely store data and transmit transactional communications:
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-[#171613]/15 dark:border-white/15 text-[#171613] dark:text-[#F7F3E8]">
                        <th className="py-2.5 pr-4 font-bold">Provider</th>
                        <th className="py-2.5 pr-4 font-bold">Function</th>
                        <th className="py-2.5 font-bold">Data Shared</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171613]/10 dark:divide-white/10 text-[#171613]/75 dark:text-[#F7F3E8]/75">
                      <tr>
                        <td className="py-2.5 pr-4 font-medium text-[#171613] dark:text-[#F7F3E8]">Supabase Inc.</td>
                        <td className="py-2.5 pr-4">PostgreSQL Database &amp; Private Storage</td>
                        <td className="py-2.5">Database storage (with provider-managed volume encryption at rest) and private file attachment storage</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-4 font-medium text-[#171613] dark:text-[#F7F3E8]">Resend Inc.</td>
                        <td className="py-2.5 pr-4">Transactional Email Delivery</td>
                        <td className="py-2.5">Email address, verification OTPs, task reminders</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-4 font-medium text-[#171613] dark:text-[#F7F3E8]">Expo (650 Industries)</td>
                        <td className="py-2.5 pr-4">Push Notification Relay (EAS)</td>
                        <td className="py-2.5">Push token, chore title, due date string</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-4 font-medium text-[#171613] dark:text-[#F7F3E8]">Google LLC</td>
                        <td className="py-2.5 pr-4">Single Sign-On (Google OAuth 2.0)</td>
                        <td className="py-2.5">Profile authentication exchange (when chosen)</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-4 font-medium text-[#171613] dark:text-[#F7F3E8]">Vercel Inc.</td>
                        <td className="py-2.5 pr-4">Backend Serverless API Hosting</td>
                        <td className="py-2.5">API request processing with TLS encryption in transit</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* 8. Retention & Deletion */}
            <section id="retention-deletion" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] dark:text-[#F7F3E8] flex items-center gap-2">
                <span className="text-[#4A2E4F] dark:text-[#E8BDDF]">8.</span>
                Data Retention &amp; Self-Service Deletion
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 dark:bg-[#18161D]/80 border border-[#171613]/10 dark:border-white/10 shadow-sm space-y-3.5 text-sm sm:text-base leading-relaxed text-[#171613]/80 dark:text-[#F7F3E8]/80">
                <p>
                  You retain full control over your personal account:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong>Self-Service Account Deletion:</strong> You can delete your NYMBO account at any time directly through the app (<code className="text-xs bg-[#171613]/5 dark:bg-white/10 px-1 py-0.5 rounded font-mono">DELETE /api/me</code>). Deleting your account permanently removes your credentials, active sessions, and personal notification preferences.
                  </li>
                  <li>
                    <strong>Owner Transfer Safeguard:</strong> If you are the sole Owner of a household that has other active members, ownership must be transferred to another member before your account can be deleted, preventing accidental loss of access for family members.
                  </li>
                  <li>
                    <strong>Household Deletion &amp; Attachment Cleanup:</strong> If you are the sole member of a household, deleting your account triggers the deletion of that household, including its chores, bills, records, and activity feed. Stored file attachments under the household are cleared from cloud storage prior to database deletion.
                  </li>
                  <li>
                    <strong>Household Departure vs. Account Deletion:</strong> Leaving a multi-member household (<code className="text-xs bg-[#171613]/5 dark:bg-white/10 px-1 py-0.5 rounded font-mono">POST /api/households/current/leave</code>) removes your membership from that household only; it does not delete your account, credentials, or sessions. If you choose to delete your account, your user account is removed and relational references on past household chores and activity are unlinked (<code className="text-xs bg-[#171613]/5 dark:bg-white/10 px-1 py-0.5 rounded font-mono">SetNull</code>). Static activity descriptions recorded prior to deletion (such as a historical member departure record or item title) may remain in the household log.
                  </li>
                  <li>
                    <strong>Operational Deletion vs. Disaster Recovery Backups:</strong> Deletion of accounts, households, or records takes effect immediately in the live operational database. Automated disaster recovery backups maintained by our database provider (Supabase) are retained for system recovery and expire or are overwritten according to provider infrastructure lifecycle schedules.
                  </li>
                </ul>
              </div>
            </section>

            {/* 9. Age Restrictions */}
            <section id="children" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] dark:text-[#F7F3E8] flex items-center gap-2">
                <span className="text-[#4A2E4F] dark:text-[#E8BDDF]">9.</span>
                Age Restrictions &amp; Children&apos;s Privacy
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 dark:bg-[#18161D]/80 border border-[#171613]/10 dark:border-white/10 shadow-sm space-y-3.5 text-sm sm:text-base leading-relaxed text-[#171613]/80 dark:text-[#F7F3E8]/80">
                <p>
                  NYMBO is engineered for adults and domestic household coordinators managing bills, warranties, and maintenance commitments. The application is not directed to children under 13 years of age (or 16 where applicable by local law).
                </p>
                <p>
                  We do not knowingly solicit or collect personal information from children under 13. If we become aware that personal information of a child under 13 has been collected without verifiable parental consent, we will promptly delete the data.
                </p>
              </div>
            </section>

            {/* 10. User Rights & Contact */}
            <section id="user-rights" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] dark:text-[#F7F3E8] flex items-center gap-2">
                <span className="text-[#4A2E4F] dark:text-[#E8BDDF]">10.</span>
                User Rights &amp; Support Contact
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 dark:bg-[#18161D]/80 border border-[#171613]/10 dark:border-white/10 shadow-sm space-y-4 text-sm sm:text-base leading-relaxed text-[#171613]/80 dark:text-[#F7F3E8]/80">
                <p>
                  Depending on your jurisdiction (such as under GDPR or CCPA), you may have rights to access, correct, export, or delete your personal data. You can exercise these rights directly within NYMBO settings or by submitting a request to our privacy support contact.
                </p>
                <div className="p-5 rounded-xl border border-[#4A2E4F]/20 dark:border-[#E8BDDF]/20 bg-[#4A2E4F]/5 dark:bg-[#4A2E4F]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <strong className="block text-sm font-bold text-[#171613] dark:text-[#F7F3E8]">
                      Aformix Privacy Support
                    </strong>
                    <span className="text-xs text-[#171613]/60 dark:text-[#F7F3E8]/60 font-mono">
                      Brand: Aformix · www.aformix.com
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
                    <div className="flex items-center gap-2">
                      <a
                        href={`mailto:${primaryContactEmail}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#4A2E4F] text-[#F7F3E8] text-xs font-bold font-mono hover:bg-[#3C5B4E] transition-colors"
                      >
                        <Mail size={13} />
                        <span>{primaryContactEmail}</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="p-1.5 rounded-full border border-[#171613]/15 dark:border-white/15 text-[#171613]/70 dark:text-[#F7F3E8]/70 hover:text-[#171613] dark:hover:text-white transition-colors cursor-pointer"
                        title="Copy privacy contact email address"
                        aria-label="Copy privacy contact email address"
                      >
                        {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 11. Governance & Distribution Disclosures */}
            <section id="governance-notes" className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171613] dark:text-[#F7F3E8] flex items-center gap-2">
                <span className="text-[#4A2E4F] dark:text-[#E8BDDF]">11.</span>
                Governance &amp; Distribution Disclosures
              </h2>
              <div className="p-6 rounded-2xl bg-white/70 dark:bg-[#18161D]/80 border border-[#171613]/10 dark:border-white/10 shadow-sm space-y-3.5 text-xs sm:text-sm leading-relaxed text-[#171613]/75 dark:text-[#F7F3E8]/75">
                <p>
                  <strong>Distribution Model:</strong> NYMBO is currently in pre-release with public Android availability Syncing Soon. Direct Android package distribution will be provided via the official Aformix website, with any future marketplace releases accompanied by corresponding store-specific compliance filings.
                </p>
                <p>
                  <strong>Cross-Border Processing:</strong> Cloud infrastructure services supporting NYMBO are hosted in secure data center environments. Where processing involves cross-border transmission, contractual safeguards and encryption standards are maintained with our infrastructure partners.
                </p>
                <p>
                  <strong>Contact for Governance Inquiries:</strong> For inquiries regarding data protection policies or regulatory matters, contact <a href={`mailto:${primaryContactEmail}`} className="font-mono underline text-[#4A2E4F] dark:text-[#E8BDDF]">{primaryContactEmail}</a> or general inquiries at <a href={`mailto:${generalContactEmail}`} className="font-mono underline text-[#4A2E4F] dark:text-[#E8BDDF]">{generalContactEmail}</a>.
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
      <footer className="relative z-20 w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-8 border-t border-[#171613]/10 dark:border-white/10 text-xs font-mono text-[#171613]/50 dark:text-[#F7F3E8]/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
        <div>
          <span>© 2026 Aformix. All rights reserved.</span>
          <span className="mx-2">•</span>
          <Link href="/nymbo" className="hover:underline text-[#4A2E4F] dark:text-[#E8BDDF]">
            NYMBO Home
          </Link>
          <span className="mx-2">•</span>
          <Link href="/terms-of-service" className="hover:underline text-[#4A2E4F] dark:text-[#E8BDDF]">
            Terms of Service
          </Link>
          <span className="mx-2">•</span>
          <button
            type="button"
            onClick={openCookieConsent}
            className="hover:underline text-[#4A2E4F] dark:text-[#E8BDDF] cursor-pointer bg-transparent border-0 p-0 font-inherit"
          >
            Cookie settings
          </button>
        </div>
        <span className="text-[11px] text-[#171613]/40 dark:text-[#F7F3E8]/40">
          NYMBO Data Safety · Built under the Aformix Brand
        </span>
      </footer>
    </div>
  );
}
