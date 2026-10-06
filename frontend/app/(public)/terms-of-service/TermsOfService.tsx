"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Zap,
  Shield,
  CreditCard,
  Calendar,
  Copyleft,
  AlertTriangle,
  Scale,
  Power,
  Link as LinkIcon,
  Eye,
  RefreshCw,
  Gavel,
  Mail,
  ChevronRight,
  Copy,
  Check,
  ArrowUp,
  Menu,
  X,
  Clock,
} from "lucide-react";
import {
  TERMS_OF_SERVICE_DATA,
} from "@/constants/termsData";
import Divider from "@/components/Divider";

interface SectionItem {
  title?: string;
  name?: string;
  condition?: string;
  description: string;
}

const iconMap: { [key: string]: React.ReactNode } = {
  BookOpen: <BookOpen className="w-5 h-5" />,
  Zap: <Zap className="w-5 h-5" />,
  Shield: <Shield className="w-5 h-5" />,
  CreditCard: <CreditCard className="w-5 h-5" />,
  Calendar: <Calendar className="w-5 h-5" />,
  Copyleft: <Copyleft className="w-5 h-5" />,
  AlertTriangle: <AlertTriangle className="w-5 h-5" />,
  Scale: <Scale className="w-5 h-5" />,
  Power: <Power className="w-5 h-5" />,
  Link: <LinkIcon className="w-5 h-5" />,
  Eye: <Eye className="w-5 h-5" />,
  RefreshCw: <RefreshCw className="w-5 h-5" />,
  Gavel: <Gavel className="w-5 h-5" />,
  Mail: <Mail className="w-5 h-5" />,
};

export default function TermsOfService() {
  const [activeSection, setActiveSection] = useState<string>("introduction");
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      setScrollProgress(scrolled);
      setShowScrollTop(scrollTop > 400);

      // Dynamically highlight active section based on scroll offset
      const current = TERMS_OF_SERVICE_DATA.sections.reduce((currentId, section) => {
        const element = document.getElementById(section.id);
        if (!element) return currentId;
        const offset = element.getBoundingClientRect().top;
        return offset <= 160 ? section.id : currentId;
      }, "introduction");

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

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="terms-of-service-page min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] transition-colors duration-300 relative">
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-[#009FA8] z-50 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Background Ambiance matching homepage */}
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
        >
          {/* Eyebrow badge — mirrors homepage editorial style */}
          <div className="mb-4">
            <span className="text-[#009FA8] dark:text-primary font-black tracking-[0.35em] uppercase inline-block text-xs sm:text-sm">
              Legal & Compliance
            </span>
          </div>

          {/* Headline — Outfit font heading-1 */}
          <h1 className="heading-1 mb-5 text-center max-w-4xl mx-auto">
            Terms of Service
          </h1>

          {/* Subtitle */}
          <p className="text-[var(--color-text-muted)] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-6">
            Review the terms and conditions governing the use of Aformix websites, software development services, project engagements, and digital products.
          </p>

          {/* Trust & Meta chips */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/70 dark:bg-slate-800/70 border border-[var(--color-border)] text-[var(--color-text-muted)] shadow-sm backdrop-blur-sm">
              <Clock className="w-3.5 h-3.5 text-[#009FA8] dark:text-primary" />
              <span>Last Updated: {TERMS_OF_SERVICE_DATA.lastUpdated}</span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/70 dark:bg-slate-800/70 border border-[var(--color-border)] text-[var(--color-text-muted)] shadow-sm backdrop-blur-sm">
              <Shield className="w-3.5 h-3.5 text-[#009FA8] dark:text-primary" />
              <span>Binding Agreement</span>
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
                {TERMS_OF_SERVICE_DATA.sections.map((section) => {
                  const isActive = activeSection === section.id;

                  return (
                    <button
                      type="button"
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center justify-between group cursor-pointer ${
                        isActive
                          ? "bg-[#009FA8]/10 text-[#009FA8] dark:text-primary border-l-2 border-[#009FA8] font-bold"
                          : "text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-border)]/10"
                      }`}
                    >
                      <span className="truncate">{section.title}</span>
                      <ChevronRight
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isActive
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

          {/* Main Sections */}
          <div className="lg:col-span-3 space-y-12">
            {TERMS_OF_SERVICE_DATA.sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28"
              >
                {/* Section Header */}
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-white dark:bg-slate-800 border border-[var(--color-border)] flex items-center justify-center text-[#009FA8] dark:text-primary shadow-sm shrink-0">
                    {section.icon ? iconMap[section.icon] : <BookOpen className="w-5 h-5" />}
                  </div>
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black text-[var(--color-text)] tracking-tight">
                      {section.title}
                    </h2>
                  </div>
                </div>

                <div className="h-0.5 w-12 bg-[#009FA8] rounded-full mb-6" />

                {/* Section Content Box */}
                {section.content && (
                  <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 sm:p-8 shadow-sm mb-6">
                    <p className="text-[var(--color-text-muted)] leading-relaxed whitespace-pre-wrap text-sm sm:text-base">
                      {section.content}
                    </p>
                  </div>
                )}

                {/* Services Grid (if subsections exist) */}
                {section.subsections && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    {section.subsections.map((subsection, subIndex) => (
                      <div
                        key={subIndex}
                        className="group p-6 rounded-2xl border border-[var(--color-border)] bg-white dark:bg-slate-900 shadow-sm hover:border-[#009FA8]/40 hover:shadow-md transition-all duration-300"
                      >
                        <h4 className="text-base font-bold text-[var(--color-text)] mb-2 group-hover:text-[#009FA8] dark:group-hover:text-primary transition-colors">
                          {subsection.name}
                        </h4>
                        <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
                          {subsection.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Items List (if items exist) */}
                {section.items && (
                  <div className="space-y-3">
                    {section.items.map((item: SectionItem, itemIndex: number) => (
                      <div
                        key={itemIndex}
                        className="flex items-start gap-4 p-5 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[#009FA8]/30 transition-all duration-200 shadow-sm"
                      >
                        <div className="w-2 h-2 rounded-full bg-[#009FA8] mt-2.5 shrink-0" />
                        <div className="flex-1">
                          <h4 className="font-bold text-sm sm:text-base text-[var(--color-text)]">
                            {item.title || item.name || item.condition}
                          </h4>
                          <p className="text-[var(--color-text-muted)] text-xs sm:text-sm mt-1 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Section Separator */}
                {index < TERMS_OF_SERVICE_DATA.sections.length - 1 && (
                  <div className="my-12">
                    <Divider />
                  </div>
                )}
              </section>
            ))}

            {/* Bottom CTA Card — Signature Folio Navy matching homepage and ServiceCTA */}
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
                  Need Clarification?
                </span>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#F4F1EA] mb-4 tracking-tight">
                  Have Questions About These Terms?
                </h3>
                <p className="text-white/70 text-sm sm:text-base mb-8 max-w-xl leading-relaxed">
                  Our team is available to assist with questions about our terms, contracts, and software delivery standards.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full sm:w-auto">
                  <a
                    href="mailto:hello@aformix.com"
                    className="w-full sm:w-auto text-center bg-[#009FA8] text-[#11134D] hover:bg-[#008F9C] font-bold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-xl inline-flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    <Mail size={16} />
                    <span>Contact Us</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => copyToClipboard("hello@aformix.com")}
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
                  Response time: {TERMS_OF_SERVICE_DATA.contactInfo.hours}
                </p>
              </div>
            </div>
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