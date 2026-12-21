"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ClipboardCheck,
  Cookie,
  Globe,
  Lock,
  Mail,
  Monitor,
  ShieldCheck,
  ShieldAlert,
  Sparkles,
  ServerCog,
  Clock3,
  BarChart3,
  Bell,
  Users,
  ChevronRight,
  Copy,
  Check,
  ArrowUp,
  Menu,
  X,
  Shield,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Divider from "@/components/Divider";

interface PolicyCard {
  title: string;
  description: string;
  icon: LucideIcon;
}

const policyCards: PolicyCard[] = [
  {
    title: "Personal Information",
    description:
      "Information you provide directly, such as contact details, project briefs, and account preferences.",
    icon: Users,
  },
  {
    title: "Technical Information",
    description:
      "Device, browser, IP address, and session data used to deliver fast, compatible experiences.",
    icon: Monitor,
  },
  {
    title: "Cookies & Tracking",
    description:
      "Persistent and session cookies that support authentication, analytics, and interface personalization.",
    icon: Cookie,
  },
  {
    title: "Communication Data",
    description:
      "Messages, support requests, and email interactions that help us respond quickly and clearly.",
    icon: Mail,
  },
  {
    title: "Usage Analytics",
    description:
      "Behavior and performance data used to refine our platform, product features, and client workflows.",
    icon: BarChart3,
  },
];

const usageItems = [
  {
    title: "Newsletter",
    description:
      "If you subscribe, we store your email address and the dates you subscribed, confirmed or unsubscribed. We use it only to send Aformix updates. You can unsubscribe using the link in our email, or ask us to delete your address at hello@aformix.com.",
    icon: Mail,
  },
  {
    title: "Improve Services",
    description:
      "We use data to optimize website performance, enhance product workflows, and build features that matter to our clients.",
    icon: Sparkles,
  },
  {
    title: "Customer Support",
    description:
      "Client service, onboarding, and project coordination rely on accurate information and secure communications.",
    icon: Bell,
  },
  {
    title: "Security Monitoring",
    description:
      "We detect threats, prevent abuse, and protect your account using advanced monitoring and secure infrastructure.",
    icon: ShieldCheck,
  },
  {
    title: "Performance Analytics",
    description:
      "Aggregated insights inform product refinement, UX enhancements, and server-side improvements.",
    icon: BarChart3,
  },
  {
    title: "Legal Compliance",
    description:
      "We process data to comply with regulations, contract obligations, and legitimate corporate governance needs.",
    icon: ShieldAlert,
  },
];

const cookiePolicies = [
  {
    title: "Essential Cookies",
    description:
      "Required for secure login, form validation, and core functionality across Aformix services.",
    status: "Always active",
  },
  {
    title: "Analytics Cookies",
    description:
      "Used to understand traffic patterns, improve navigation, and measure performance anonymously.",
    status: "Opt-in recommended",
  },
  {
    title: "Performance Cookies",
    description:
      "Help us load pages faster and remember interface preferences for future visits.",
    status: "Adaptive and optional",
  },
];

const securityHighlights = [
  {
    title: "Encryption at Rest and Transit",
    description:
      "We protect stored data and data in transit with industry-standard TLS and database encryption protocols.",
    icon: Lock,
  },
  {
    title: "Secure Infrastructure",
    description:
      "Our hosting and servers are chosen for strict compliance, redundancy, isolation, and continuous uptime.",
    icon: ServerCog,
  },
];

const thirdPartyPartners = [
  {
    title: "Analytics Providers",
    description:
      "We rely on trusted analytics partners for anonymous performance insights and product telemetry.",
    icon: BarChart3,
  },
  {
    title: "Hosting Platforms",
    description:
      "Cloud infrastructure providers deliver fast, scalable hosting for Aformix digital experiences.",
    icon: ServerCog,
  },
  {
    title: "Authentication Systems",
    description:
      "Secure login and user identity verification are safeguarded by industry-standard authentication systems.",
    icon: Lock,
  },
];

const userRights = [
  {
    title: "Access Your Data",
    description:
      "Request a copy of the personal information we process regarding your account or services.",
    icon: ClipboardCheck,
  },
  {
    title: "Request Deletion",
    description:
      "Ask us to remove data when it is no longer necessary for its original contractual purpose.",
    icon: ShieldAlert,
  },
  {
    title: "Modify Information",
    description:
      "Keep your profile, billing details, and project preferences accurate and up to date.",
    icon: Sparkles,
  },
  {
    title: "Withdraw Consent",
    description:
      "You may revoke marketing communications at any time without impacting core service delivery.",
    icon: Bell,
  },
  {
    title: "Data Portability",
    description:
      "Receive your personal data in a structured, commonly used format suitable for transfer.",
    icon: Globe,
  },
];

const sectionLinks = [
  { id: "overview", label: "Overview" },
  { id: "collection", label: "Information We Collect" },
  { id: "usage", label: "How We Use Information" },
  { id: "cookies", label: "Cookies Policy" },
  { id: "security", label: "Data Security" },
  { id: "third-party", label: "Third-Party Services" },
  { id: "rights", label: "Your Rights" },
  { id: "children", label: "Children's Privacy" },
  { id: "updates", label: "Policy Updates" },
  { id: "contact", label: "Contact & Questions" },
];

const contactEmail = "hello@aformix.com";

export default function PrivacyPolicyPage() {
  const [activeSection, setActiveSection] = useState("overview");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(scrolled);
      setShowScrollTop(scrollTop > 400);

      const current = sectionLinks.reduce((currentId, section) => {
        const sectionElement = document.getElementById(section.id);
        if (!sectionElement) return currentId;
        const offset = sectionElement.getBoundingClientRect().top;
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
      element.scrollIntoView({ behavior: "smooth" });
      setSidebarOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(contactEmail);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="privacy-policy-page min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] transition-colors duration-300 relative">
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-[#009FA8] z-50 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Subtle Background Ambiance */}
      <div
        className="absolute top-24 right-10 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 left-10 w-96 h-96 rounded-full bg-secondary/5 blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-24 pt-28 pb-20 relative z-10">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1] }}
          className="text-center mb-10"
          id="overview"
        >
          {/* Eyebrow badge — mirrors homepage editorial style */}
          <div className="mb-4">
            <span className="text-[#009FA8] dark:text-primary font-black tracking-[0.35em] uppercase inline-block text-xs sm:text-sm">
              Privacy & Trust
            </span>
          </div>

          {/* Headline — Outfit font heading-1 */}
          <h1 className="heading-1 mb-5 text-center max-w-4xl mx-auto">
            Privacy Policy
          </h1>

          {/* Subtitle */}
          <p className="text-[var(--color-text-muted)] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-6">
            At Aformix, we build software, systems, and digital products backed by transparent privacy practices, secure systems, and client-first data controls.
          </p>

          {/* Trust & Meta chips */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/70 dark:bg-slate-800/70 border border-[var(--color-border)] text-[var(--color-text-muted)] shadow-sm backdrop-blur-sm">
              <Clock3 className="w-3.5 h-3.5 text-[#009FA8] dark:text-primary" />
              <span>Last Updated: December 21, 2026</span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/70 dark:bg-slate-800/70 border border-[var(--color-border)] text-[var(--color-text-muted)] shadow-sm backdrop-blur-sm">
              <ShieldCheck className="w-3.5 h-3.5 text-[#009FA8] dark:text-primary" />
              <span>Clear Data Ownership</span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/70 dark:bg-slate-800/70 border border-[var(--color-border)] text-[var(--color-text-muted)] shadow-sm backdrop-blur-sm">
              <Lock className="w-3.5 h-3.5 text-[#009FA8] dark:text-primary" />
              <span>Encrypted Storage & Transit</span>
            </div>
          </div>
        </motion.section>

        <Divider />

        {/* Mobile Quick Nav Toggle */}
        <div className="lg:hidden mb-6 flex justify-end">
          <button
            type="button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-[var(--color-border)] shadow-sm text-[var(--color-text)] font-semibold text-xs tracking-wider uppercase cursor-pointer"
          >
            {sidebarOpen ? <X size={16} className="text-[#009FA8]" /> : <Menu size={16} className="text-[#009FA8]" />}
            <span>{sidebarOpen ? "Close Index" : "Page Navigation"}</span>
          </button>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12 items-start">
          {/* Sidebar Navigation */}
          <aside className={`${sidebarOpen ? "block" : "hidden"} lg:block lg:col-span-1`}>
            <div className="sticky top-28 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-sm">
              <h3 className="text-xs font-black uppercase tracking-widest text-[var(--color-text-muted)] mb-4">
                Quick Navigation
              </h3>
              <nav className="space-y-1">
                {sectionLinks.map((section) => {
                  const isActive = activeSection === section.id;

                  return (
                    <button
                      type="button"
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center justify-between group cursor-pointer ${isActive
                          ? "bg-[#009FA8]/10 text-[#009FA8] dark:text-primary border-l-2 border-[#009FA8] font-bold"
                          : "text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-border)]/10"
                        }`}
                    >
                      <span className="truncate">{section.label}</span>
                      <ChevronRight
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${isActive
                            ? "text-[#009FA8] dark:text-primary translate-x-0.5"
                            : "text-transparent group-hover:text-[var(--color-text-muted)]"
                          }`}
                      />
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Main Content Sections */}
          <div className="lg:col-span-3 space-y-12">
            {/* 1. Introduction / Overview */}
            <section className="scroll-mt-28">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-11 h-11 rounded-xl bg-white dark:bg-slate-800 border border-[var(--color-border)] flex items-center justify-center text-[#009FA8] dark:text-primary shadow-sm shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-[var(--color-text)] tracking-tight">
                    Introduction
                  </h2>
                </div>
              </div>

              <div className="h-0.5 w-12 bg-[#009FA8] rounded-full mb-6" />

              <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 sm:p-8 shadow-sm">
                <p className="text-[var(--color-text-muted)] leading-relaxed text-sm sm:text-base mb-4">
                  This document explains how Aformix collects, processes, and safeguards information when you engage with our web development, design, and digital strategy services.
                </p>
                <div className="p-4 rounded-xl bg-white/50 dark:bg-slate-900/50 border border-[var(--color-border)] text-xs sm:text-sm text-[var(--color-text-muted)]">
                  <strong className="text-[var(--color-text)]">Our Commitment:</strong> We gather only what is necessary to create secure, customized solutions for every client and visitor, maintaining confidentiality and integrity at every stage.
                </div>
              </div>
            </section>

            <Divider />

            {/* 2. Information We Collect */}
            <section id="collection" className="scroll-mt-28">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-11 h-11 rounded-xl bg-white dark:bg-slate-800 border border-[var(--color-border)] flex items-center justify-center text-[#009FA8] dark:text-primary shadow-sm shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-[var(--color-text)] tracking-tight">
                    Information We Collect
                  </h2>
                </div>
              </div>

              <div className="h-0.5 w-12 bg-[#009FA8] rounded-full mb-6" />

              <p className="text-[var(--color-text-muted)] text-sm sm:text-base leading-relaxed mb-6">
                We gather only what is strictly necessary to deliver high-performance, compatible, and secure digital products.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {policyCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.title}
                      className="group p-6 rounded-2xl border border-[var(--color-border)] bg-white dark:bg-slate-900 shadow-sm hover:border-[#009FA8]/40 hover:shadow-md transition-all duration-300"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] flex items-center justify-center text-[#009FA8] dark:text-primary mb-4">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h4 className="text-base font-bold text-[var(--color-text)] mb-2 group-hover:text-[#009FA8] dark:group-hover:text-primary transition-colors">
                        {card.title}
                      </h4>
                      <p className="text-[var(--color-text-muted)] text-xs sm:text-sm leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            <Divider />

            {/* 3. How We Use Information */}
            <section id="usage" className="scroll-mt-28">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-11 h-11 rounded-xl bg-white dark:bg-slate-800 border border-[var(--color-border)] flex items-center justify-center text-[#009FA8] dark:text-primary shadow-sm shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-[var(--color-text)] tracking-tight">
                    How We Use Information
                  </h2>
                </div>
              </div>

              <div className="h-0.5 w-12 bg-[#009FA8] rounded-full mb-6" />

              <div className="space-y-3">
                {usageItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 p-5 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[#009FA8]/30 transition-all duration-200 shadow-sm"
                    >
                      <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-[var(--color-border)] flex items-center justify-center text-[#009FA8] dark:text-primary shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm sm:text-base text-[var(--color-text)]">
                          {item.title}
                        </h4>
                        <p className="text-[var(--color-text-muted)] text-xs sm:text-sm mt-1 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <Divider />

            {/* 4. Cookies Policy */}
            <section id="cookies" className="scroll-mt-28">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-11 h-11 rounded-xl bg-white dark:bg-slate-800 border border-[var(--color-border)] flex items-center justify-center text-[#009FA8] dark:text-primary shadow-sm shrink-0">
                  <Cookie className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-[var(--color-text)] tracking-tight">
                    Cookies Policy
                  </h2>
                </div>
              </div>

              <div className="h-0.5 w-12 bg-[#009FA8] rounded-full mb-6" />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {cookiePolicies.map((cookie) => (
                  <div
                    key={cookie.title}
                    className="p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm"
                  >
                    <div className="mb-3">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#009FA8]/10 text-[#009FA8] dark:text-primary uppercase tracking-wider">
                        {cookie.status}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-[var(--color-text)] mb-2">
                      {cookie.title}
                    </h4>
                    <p className="text-[var(--color-text-muted)] text-xs sm:text-sm leading-relaxed">
                      {cookie.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <Divider />

            {/* 5. Data Security */}
            <section id="security" className="scroll-mt-28">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-11 h-11 rounded-xl bg-white dark:bg-slate-800 border border-[var(--color-border)] flex items-center justify-center text-[#009FA8] dark:text-primary shadow-sm shrink-0">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-[var(--color-text)] tracking-tight">
                    Data Security
                  </h2>
                </div>
              </div>

              <div className="h-0.5 w-12 bg-[#009FA8] rounded-full mb-6" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {securityHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 p-6 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] shadow-sm"
                    >
                      <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-[var(--color-border)] flex items-center justify-center text-[#009FA8] dark:text-primary shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-base text-[var(--color-text)]">
                          {item.title}
                        </h4>
                        <p className="text-[var(--color-text-muted)] text-xs sm:text-sm mt-1.5 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <Divider />

            {/* 6. Third-Party Services */}
            <section id="third-party" className="scroll-mt-28">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-11 h-11 rounded-xl bg-white dark:bg-slate-800 border border-[var(--color-border)] flex items-center justify-center text-[#009FA8] dark:text-primary shadow-sm shrink-0">
                  <ServerCog className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-[var(--color-text)] tracking-tight">
                    Third-Party Services
                  </h2>
                </div>
              </div>

              <div className="h-0.5 w-12 bg-[#009FA8] rounded-full mb-6" />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {thirdPartyPartners.map((service) => {
                  const Icon = service.icon;
                  return (
                    <div
                      key={service.title}
                      className="p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm"
                    >
                      <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-[var(--color-border)] flex items-center justify-center text-[#009FA8] dark:text-primary mb-3">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h4 className="text-base font-bold text-[var(--color-text)] mb-2">
                        {service.title}
                      </h4>
                      <p className="text-[var(--color-text-muted)] text-xs sm:text-sm leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            <Divider />

            {/* 7. Your Rights */}
            <section id="rights" className="scroll-mt-28">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-11 h-11 rounded-xl bg-white dark:bg-slate-800 border border-[var(--color-border)] flex items-center justify-center text-[#009FA8] dark:text-primary shadow-sm shrink-0">
                  <ClipboardCheck className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-[var(--color-text)] tracking-tight">
                    Your Rights
                  </h2>
                </div>
              </div>

              <div className="h-0.5 w-12 bg-[#009FA8] rounded-full mb-6" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {userRights.map((right) => {
                  const Icon = right.icon;
                  return (
                    <div
                      key={right.title}
                      className="flex items-start gap-4 p-5 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[#009FA8]/30 transition-all duration-200 shadow-sm"
                    >
                      <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-[var(--color-border)] flex items-center justify-center text-[#009FA8] dark:text-primary shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm sm:text-base text-[var(--color-text)]">
                          {right.title}
                        </h4>
                        <p className="text-[var(--color-text-muted)] text-xs sm:text-sm mt-1 leading-relaxed">
                          {right.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <Divider />

            {/* 8. Children's Privacy */}
            <section id="children" className="scroll-mt-28">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-11 h-11 rounded-xl bg-white dark:bg-slate-800 border border-[var(--color-border)] flex items-center justify-center text-[#009FA8] dark:text-primary shadow-sm shrink-0">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-[var(--color-text)] tracking-tight">
                    Children&apos;s Privacy
                  </h2>
                </div>
              </div>

              <div className="h-0.5 w-12 bg-[#009FA8] rounded-full mb-6" />

              <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 sm:p-8 shadow-sm">
                <p className="text-[var(--color-text-muted)] text-sm sm:text-base leading-relaxed">
                  Aformix services are designed for businesses, professionals, and adults. We do not knowingly collect or solicit personal data from children under 16 years of age. If we learn that such data has been collected, we will take immediate measures to delete it.
                </p>
              </div>
            </section>

            <Divider />

            {/* 9. Policy Updates */}
            <section id="updates" className="scroll-mt-28">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-11 h-11 rounded-xl bg-white dark:bg-slate-800 border border-[var(--color-border)] flex items-center justify-center text-[#009FA8] dark:text-primary shadow-sm shrink-0">
                  <Bell className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-[var(--color-text)] tracking-tight">
                    Policy Updates
                  </h2>
                </div>
              </div>

              <div className="h-0.5 w-12 bg-[#009FA8] rounded-full mb-6" />

              <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 sm:p-8 shadow-sm">
                <p className="text-[var(--color-text-muted)] text-sm sm:text-base leading-relaxed">
                  We periodically update this policy to reflect changes in our products, legal standards, and industry best practices. Any revisions will be published here with an updated effective date. Continued use of Aformix after changes signifies agreement.
                </p>
              </div>
            </section>

            {/* 10. Bottom Contact CTA Card — Folio Navy matching homepage and ServiceCTA */}
            <section id="contact" className="scroll-mt-28">
              <div className="relative rounded-3xl overflow-hidden p-8 sm:p-12 md:p-14 bg-[#11134D] text-[#F4F1EA] shadow-2xl border border-[rgba(17,19,77,0.18)] max-w-4xl mx-auto text-center mt-16">
                {/* Folio Grid Overlay */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-[0.06]"
                  style={{
                    backgroundSize: "32px 32px",
                    backgroundImage:
                      "linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)",
                  }}
                  aria-hidden="true"
                />

                <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
                  <span className="text-[#009FA8] font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
                    Have Questions?
                  </span>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#F4F1EA] mb-4 tracking-tight">
                    Have Questions About Your Privacy?
                  </h3>
                  <p className="text-white/70 text-sm sm:text-base mb-8 max-w-xl leading-relaxed">
                    Our team is available to assist with privacy inquiries, data subject access requests, and compliance details.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full sm:w-auto">
                    <a
                      href={`mailto:${contactEmail}`}
                      className="w-full sm:w-auto text-center bg-[#009FA8] text-[#11134D] hover:bg-[#008F9C] font-bold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-xl inline-flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer"
                    >
                      <Mail size={16} />
                      <span>Email Privacy Team</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="w-full sm:w-auto text-center border border-white/20 text-[#F4F1EA] hover:bg-white/10 font-semibold text-xs sm:text-sm px-7 py-3.5 rounded-xl inline-flex items-center justify-center gap-2 transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check size={16} className="text-[#009FA8]" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy size={16} />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-xs text-white/50 mt-6">
                    Direct inquiries: {contactEmail}
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Floating Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-40 w-11 h-11 rounded-xl bg-[#009FA8] text-[#11134D] hover:bg-[#008F9C] shadow-lg flex items-center justify-center transition-all duration-200 cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}