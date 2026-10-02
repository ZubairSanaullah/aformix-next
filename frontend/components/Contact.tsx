'use client';

import React, { useRef, useState, useEffect, useCallback, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Send, Mail, Phone, MapPin, Clock, CheckCircle2 } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { trackEvent } from "@/lib/analytics";
import { trackPostHogEvent, POSTHOG_EVENTS } from "@/lib/analytics/events";

gsap.registerPlugin(ScrollTrigger);

export type EngagementPathId = "build" | "rebuild" | "scale" | "other";
export type PlanAtLanding = "build" | "rebuild" | "scale" | "none" | "invalid";

export interface EngagementOption {
  id: EngagementPathId;
  label: string;
  badge: string;
  description: string;
  heading: string;
  projectLabel: string;
  projectPlaceholder: string;
}

export const ENGAGEMENT_OPTIONS: EngagementOption[] = [
  {
    id: "build",
    label: "BUILD",
    badge: "New Product",
    description: "For turning an idea into a working digital product.",
    heading: "Let's talk about building it.",
    projectLabel: "What are you looking to build?",
    projectPlaceholder:
      "The product idea, who it's for, and what it needs to do first. A few sentences is enough.",
  },
  {
    id: "rebuild",
    label: "REBUILD",
    badge: "Modernization",
    description: "For businesses and products that need a better version of what already exists.",
    heading: "Let's talk about rebuilding it.",
    projectLabel: "What exists today, and what needs to change?",
    projectPlaceholder:
      "What you have now (site, app or system), what isn't working, and what a better version should do.",
  },
  {
    id: "scale",
    label: "SCALE",
    badge: "Engineering",
    description: "For teams with software already in motion that need engineering capacity.",
    heading: "Let's talk about your engineering needs.",
    projectLabel:
      "What are you building, and where does your team need engineering support?",
    projectPlaceholder:
      "Your product, your stack if relevant, and where extra engineering capacity would help.",
  },
  {
    id: "other",
    label: "OTHER",
    badge: "General",
    description: "Not sure which fits yet? Tell us what you're working on.",
    heading: "Tell us what you're working on.",
    projectLabel: "What would you like to talk about?",
    projectPlaceholder:
      "Tell us about your project or situation. A few sentences is enough.",
  },
];

const TIMELINE_OPTIONS = [
  "ASAP",
  "Next 30 days",
  "1–3 months",
  "Exploring",
] as const;

export function parseLandingPlan(param: string | null): {
  path: EngagementPathId;
  planAtLanding: PlanAtLanding;
} {
  if (param === null || param === undefined || param.trim() === "") {
    return { path: "other", planAtLanding: "none" };
  }
  const normalized = param.trim().toLowerCase();
  if (normalized === "build") return { path: "build", planAtLanding: "build" };
  if (normalized === "rebuild") return { path: "rebuild", planAtLanding: "rebuild" };
  if (normalized === "scale") return { path: "scale", planAtLanding: "scale" };
  return { path: "other", planAtLanding: "invalid" };
}

interface FormState {
  name: string;
  email: string;
  link: string;
  timeline: string;
  phone: string;
  message: string;
  botcheck: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  link?: string;
  message?: string;
}

/**
 * Isolated search-params listener inside a Suspense boundary
 * to ensure App Router static page generation and SSR succeed without hydration bailouts.
 */
function SearchParamsHandler({
  onPlanDetected,
}: {
  onPlanDetected: (landing: { path: EngagementPathId; planAtLanding: PlanAtLanding }) => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const rawPlan = searchParams ? searchParams.get("plan") : null;
    onPlanDetected(parseLandingPlan(rawPlan));
  }, [searchParams, onPlanDetected]);

  return null;
}

export interface ContactProps {
  initialPlan?: string;
  headingLevel?: "h1" | "h2";
}

const Contact: React.FC<ContactProps> = ({ initialPlan, headingLevel = "h2" }) => {
  const HeadingTag = headingLevel;
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  const initialLanding = parseLandingPlan(initialPlan ?? null);

  const [activePath, setActivePath] = useState<EngagementPathId>(initialLanding.path);
  const [hasManuallySelected, setHasManuallySelected] = useState(false);

  // Separate concepts: initial plan at landing and initial path vs. current active selection
  const planAtLandingRef = useRef<PlanAtLanding>(initialLanding.planAtLanding);
  const initialPathRef = useRef<EngagementPathId>(initialLanding.path);
  const hasInitializedFromUrlRef = useRef(Boolean(initialPlan));

  const [formState, setFormState] = useState<FormState>({
    name: "",
    email: "",
    link: "",
    timeline: "",
    phone: "",
    message: "",
    botcheck: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const formStartedRef = useRef(false);

  // Sync landing plan once on mount or URL change (if user hasn't manually clicked another path)
  const handlePlanDetected = useCallback(
    (landing: { path: EngagementPathId; planAtLanding: PlanAtLanding }) => {
      if (!hasInitializedFromUrlRef.current) {
        hasInitializedFromUrlRef.current = true;
        planAtLandingRef.current = landing.planAtLanding;
        initialPathRef.current = landing.path;
      }

      if (!hasManuallySelected) {
        setActivePath(landing.path);
      }
    },
    [hasManuallySelected]
  );

  const handleSelectPath = (pathId: EngagementPathId) => {
    setHasManuallySelected(true);
    setActivePath(pathId);
    // Preserves typed input fields across path changes
  };

  const currentConfig =
    ENGAGEMENT_OPTIONS.find((o) => o.id === activePath) || ENGAGEMENT_OPTIONS[3];

  // Focus heading when inline success state renders
  useEffect(() => {
    if (submitted) {
      successHeadingRef.current?.focus();
    }
  }, [submitted]);

  // ─── GSAP Animations ────────────────────────────────────────────────────────
  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      tl.fromTo(
        ".contact-badge",
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }
      )
        .fromTo(
          ".contact-heading",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
          "-=0.3"
        )
        .fromTo(
          ".contact-sub",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
          "-=0.4"
        )
        .fromTo(
          ".contact-form-panel",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
          "-=0.3"
        );
    },
    { scope: sectionRef }
  );

  // ─── Lightweight URL Validation ─────────────────────────────────────────────
  const isValidUrl = (url: string): boolean => {
    const trimmed = url.trim();
    if (!trimmed) return true; // Optional field
    if (trimmed.includes(" ")) return false;
    try {
      const candidate =
        trimmed.startsWith("http://") || trimmed.startsWith("https://")
          ? trimmed
          : `https://${trimmed}`;
      const parsed = new URL(candidate);
      return parsed.hostname.length > 0 && !candidate.includes(" ");
    } catch {
      return false;
    }
  };

  // ─── Validation (10–3000 chars for project notes) ───────────────────────────
  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formState.name.trim()) {
      newErrors.name = "Full name is required.";
    }

    if (!formState.email.trim()) {
      newErrors.email = "Work email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (formState.link.trim() && !isValidUrl(formState.link)) {
      newErrors.link = "Please enter a valid website or product URL.";
    }

    const trimmedMsg = formState.message.trim();
    if (!trimmedMsg || trimmedMsg.length < 10) {
      newErrors.message =
        "Please add a short note about your project (at least 10 characters).";
    } else if (trimmedMsg.length > 3000) {
      newErrors.message = "Please keep this under 3,000 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormState((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }

    if (submitError) {
      setSubmitError(null);
    }

    // Track contact_form_started on first field interaction (zero PII)
    if (!formStartedRef.current) {
      formStartedRef.current = true;
      trackPostHogEvent(POSTHOG_EVENTS.CONTACT_FORM_STARTED, {
        form_name: "contact_form",
        source_page: typeof window !== "undefined" ? window.location.pathname : "/contact",
      });
    }
  };

  // ─── Submission ─────────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    // Honeypot check: silently abort if bot filled the hidden checkbox
    if (formState.botcheck) {
      return;
    }

    if (!process.env.NEXT_PUBLIC_ACCESS_KEY) {
      setSubmitError("Contact form is not configured correctly.");
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    const pathname = typeof window !== "undefined" ? window.location.pathname : "/contact";
    const formLocation: "home_section" | "contact_page" =
      pathname === "/" ? "home_section" : "contact_page";
    const pathChanged = activePath !== initialPathRef.current;
    const upperPath = activePath.toUpperCase();

    const data = new FormData();
    data.append("access_key", process.env.NEXT_PUBLIC_ACCESS_KEY ?? "");
    data.append("from_name", "Aformix Contact Form");
    data.append("subject", `New Inquiry [${upperPath}] — ${formState.name}`);
    data.append("name", formState.name.trim());
    data.append("email", formState.email.trim());
    data.append("engagement_path", upperPath);
    data.append("message", formState.message.trim());
    data.append("source_page", pathname);
    data.append("plan_at_landing", planAtLandingRef.current);
    data.append("botcheck", "");

    // Only append optional fields when provided / non-empty
    if (formState.link.trim()) {
      data.append("existing_url", formState.link.trim());
    }
    if (formState.timeline) {
      data.append("timeline", formState.timeline);
    }
    if (formState.phone.trim()) {
      data.append("phone", formState.phone.trim());
    }

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });

      const json = await res.json();

      // Determine submission success strictly from API response body
      if (json && json.success === true) {
        // GA4: marketing conversion tracking (after confirmed success only, zero PII)
        trackEvent("generate_lead", {
          form_name: "contact_form",
          service: activePath,
          engagement_path: upperPath,
          form_location: formLocation,
        });

        // PostHog: behavioral funnel tracking (after confirmed success only, zero PII)
        trackPostHogEvent(POSTHOG_EVENTS.CONTACT_FORM_SUBMITTED, {
          form_name: "contact_form",
          source_page: pathname,
          form_location: formLocation,
          engagement_path: upperPath,
          plan_at_landing: planAtLandingRef.current,
          path_changed: pathChanged,
          timeline: formState.timeline || undefined,
          has_existing_url: Boolean(formState.link.trim()),
          has_phone: Boolean(formState.phone.trim()),
        });

        formStartedRef.current = false;
        setSubmitted(true);
      } else {
        setSubmitError(
          json?.message || "We could not deliver your message. Please try again or email us directly."
        );
      }
    } catch {
      setSubmitError("Please check your internet connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setSubmitted(false);
    setSubmitError(null);
    setFormState({
      name: "",
      email: "",
      link: "",
      timeline: "",
      phone: "",
      message: "",
      botcheck: false,
    });
    setErrors({});
  };

  // Derive first name if available
  const trimmedName = formState.name.trim();
  const firstName = trimmedName ? trimmedName.split(/\s+/)[0] : "";

  // Derive topic label for inline confirmation
  let pathTopic = "your project";
  if (activePath === "build") pathTopic = "Build";
  else if (activePath === "rebuild") pathTopic = "Rebuild";
  else if (activePath === "scale") pathTopic = "Scale";

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="reveal section-padding relative overflow-hidden w-full"
    >
      {/* Background glow effects */}
      <div
        className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[150px] -z-10 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-secondary/6 rounded-full blur-[150px] -z-10 pointer-events-none"
        aria-hidden="true"
      />

      {/* Query Param Listener wrapped in Suspense boundary */}
      <Suspense fallback={null}>
        <SearchParamsHandler onPlanDetected={handlePlanDetected} />
      </Suspense>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-24">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-10 sm:mb-14 text-center">
          <span className="contact-badge text-primary font-black tracking-[0.35em] uppercase mb-3 inline-block text-xs sm:text-sm">
            Contact
          </span>
          <HeadingTag className="contact-heading heading-2 mb-3" id="contact-heading">
            {currentConfig.heading}
          </HeadingTag>
          <p className="contact-sub text-[var(--color-text-muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
            Share a few details and we&apos;ll reply by email with next steps. No long questionnaire, and no budget needed to start.
          </p>
        </div>

        {/* Responsive Layout: Form rendered early on mobile (order-1), right on desktop (order-2) */}
        <div className="flex flex-col lg:grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          {/* ─── Form Panel ─── */}
          <div className="order-1 lg:order-2 lg:col-span-3 w-full contact-form-panel">
            <div
              className="rounded-3xl border border-[var(--color-border)] p-6 sm:p-10 shadow-xl relative overflow-hidden"
              style={{ backgroundColor: "var(--color-surface)" }}
            >
              {/* Subtle top primary highlight */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-80"
                aria-hidden="true"
              />

              {submitted ? (
                /* ─── Inline Accessible Success State (No SweetAlert2) ─── */
                <div
                  role="status"
                  aria-live="polite"
                  className="py-10 sm:py-14 px-4 sm:px-8 text-center flex flex-col items-center justify-center space-y-5"
                >
                  <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary mb-1 shadow-[0_0_25px_rgba(39,184,144,0.2)]">
                    <CheckCircle2 size={32} aria-hidden="true" />
                  </div>

                  <h3
                    ref={successHeadingRef}
                    tabIndex={-1}
                    className="text-2xl sm:text-3xl font-black text-[var(--color-text)] outline-none"
                  >
                    Message sent.
                  </h3>

                  <p className="text-[var(--color-text-muted)] text-base max-w-lg leading-relaxed">
                    {firstName ? `Thanks, ${firstName}.` : "Thanks."} We&apos;ve received your note about{" "}
                    <span className="text-[var(--color-text)] font-semibold">{pathTopic}</span> and will reply by email within one business day.
                  </p>

                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="px-6 py-3 rounded-xl border border-[var(--color-border)] text-sm font-semibold text-[var(--color-text)] hover:border-primary hover:text-primary transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                /* ─── Active Contact Form ─── */
                <>
                  {/* Engagement Path Selector Header */}
                  <div className="mb-7">
                    <label className="block text-xs font-black uppercase tracking-widest text-[var(--color-text-muted)] mb-3">
                      Engagement Path <span className="text-primary">*</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {ENGAGEMENT_OPTIONS.map((opt) => {
                        const isSelected = activePath === opt.id;
                        return (
                          <button
                            type="button"
                            key={opt.id}
                            onClick={() => handleSelectPath(opt.id)}
                            className={`text-left p-3 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                              isSelected
                                ? "border-primary bg-primary/10 shadow-[0_0_20px_rgba(39,184,144,0.15)] ring-1 ring-primary/40"
                                : "border-[var(--color-border)] hover:border-[var(--color-border-hover)] bg-transparent opacity-80 hover:opacity-100"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1 mb-1">
                              <span className="text-xs sm:text-sm font-black tracking-wide text-[var(--color-text)]">
                                {opt.label}
                              </span>
                              {isSelected && (
                                <CheckCircle2
                                  size={14}
                                  className="text-primary shrink-0"
                                  aria-hidden="true"
                                />
                              )}
                            </div>
                            <span className="text-[10px] text-[var(--color-text-muted)] font-medium leading-tight">
                              {opt.badge}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {/* Active path description */}
                    <div className="mt-3 px-3 py-2 rounded-xl bg-primary/5 border border-primary/15 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <p className="text-xs text-[var(--color-text)] font-medium">
                        {currentConfig.description}
                      </p>
                    </div>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="mb-5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-xs sm:text-sm font-medium"
                    >
                      {submitError}
                    </div>
                  )}

                  <form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4 sm:space-y-5"
                  >
                    {/* Hidden Honeypot for spam protection */}
                    <input
                      type="checkbox"
                      name="botcheck"
                      checked={formState.botcheck}
                      onChange={handleChange}
                      className="hidden"
                      style={{ display: "none" }}
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    {/* Name & Email Fields */}
                    <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-black uppercase tracking-widest text-[var(--color-text-muted)] mb-2"
                        >
                          Full Name <span className="text-primary">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          name="name"
                          required
                          aria-invalid={!!errors.name}
                          aria-describedby={errors.name ? "contact-name-error" : undefined}
                          value={formState.name}
                          onChange={handleChange}
                          placeholder="e.g. Alex Mercer"
                          className={`input-field w-full text-sm ${
                            errors.name
                              ? "!border-red-500 !shadow-[0_0_0_2px_rgba(239,68,68,0.15)]"
                              : ""
                          }`}
                        />
                        {errors.name && (
                          <p
                            className="text-red-500 text-xs mt-1.5 font-medium"
                            role="alert"
                            id="contact-name-error"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-black uppercase tracking-widest text-[var(--color-text-muted)] mb-2"
                        >
                          Work Email <span className="text-primary">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          name="email"
                          required
                          aria-invalid={!!errors.email}
                          aria-describedby={errors.email ? "contact-email-error" : undefined}
                          value={formState.email}
                          onChange={handleChange}
                          placeholder="alex@company.com"
                          className={`input-field w-full text-sm ${
                            errors.email
                              ? "!border-red-500 !shadow-[0_0_0_2px_rgba(239,68,68,0.15)]"
                              : ""
                          }`}
                        />
                        {errors.email && (
                          <p
                            className="text-red-500 text-xs mt-1.5 font-medium"
                            role="alert"
                            id="contact-email-error"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* URL Field */}
                    <div>
                      <label
                        htmlFor="contact-link"
                        className="block text-xs font-black uppercase tracking-widest text-[var(--color-text-muted)] mb-1.5"
                      >
                        Website / product URL (optional)
                      </label>
                      <input
                        id="contact-link"
                        type="text"
                        name="link"
                        aria-invalid={!!errors.link}
                        aria-describedby={errors.link ? "contact-link-error" : "contact-link-helper"}
                        value={formState.link}
                        onChange={handleChange}
                        placeholder="https://"
                        className={`input-field w-full text-sm ${
                          errors.link
                            ? "!border-red-500 !shadow-[0_0_0_2px_rgba(239,68,68,0.15)]"
                            : ""
                        }`}
                      />
                      <p
                        id="contact-link-helper"
                        className="text-[var(--color-text-muted)] text-[11px] mt-1.5"
                      >
                        Public links only. Please don&apos;t share passwords or private links.
                      </p>
                      {errors.link && (
                        <p
                          className="text-red-500 text-xs mt-1 font-medium"
                          role="alert"
                          id="contact-link-error"
                        >
                          {errors.link}
                        </p>
                      )}
                    </div>

                    {/* Timeline & Phone Fields */}
                    <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                      <div>
                        <label className="block text-xs font-black uppercase tracking-widest text-[var(--color-text-muted)] mb-2">
                          Timeline (optional)
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          {TIMELINE_OPTIONS.map((t) => {
                            const isSelected = formState.timeline === t;
                            return (
                              <button
                                type="button"
                                key={t}
                                onClick={() =>
                                  setFormState((prev) => ({
                                    ...prev,
                                    timeline: prev.timeline === t ? "" : t,
                                  }))
                                }
                                className={`py-2 px-2.5 rounded-xl text-xs font-semibold border transition-all text-center cursor-pointer ${
                                  isSelected
                                    ? "border-primary bg-primary/10 text-primary ring-1 ring-primary/30"
                                    : "border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:border-[var(--color-border-hover)]"
                                }`}
                              >
                                {t}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-black uppercase tracking-widest text-[var(--color-text-muted)] mb-2"
                        >
                          Phone / WhatsApp / Telegram (optional)
                        </label>
                        <input
                          id="contact-phone"
                          type="text"
                          name="phone"
                          value={formState.phone}
                          onChange={handleChange}
                          placeholder="e.g. +1 555 0192 or @handle"
                          className="input-field w-full text-sm"
                        />
                      </div>
                    </div>

                    {/* Project Message Field */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-black uppercase tracking-widest text-[var(--color-text-muted)]"
                        >
                          {currentConfig.projectLabel} <span className="text-primary">*</span>
                        </label>
                        <span className="text-[11px] text-[var(--color-text-muted)]">
                          Rough notes are fine.
                        </span>
                      </div>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={4}
                        maxLength={3500}
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? "contact-message-error" : undefined}
                        value={formState.message}
                        onChange={handleChange}
                        placeholder={currentConfig.projectPlaceholder}
                        className={`input-field w-full resize-none text-sm ${
                          errors.message
                            ? "!border-red-500 !shadow-[0_0_0_2px_rgba(239,68,68,0.15)]"
                            : ""
                        }`}
                      />
                      {errors.message && (
                        <p
                          className="text-red-500 text-xs mt-1.5 font-medium"
                          role="alert"
                          id="contact-message-error"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-primary w-full flex items-center justify-center gap-3 py-4 text-sm sm:text-base font-bold group disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                    >
                      {submitting ? (
                        <>
                          <div
                            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"
                            aria-hidden="true"
                          />
                          <span>Sending Inquiry…</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send
                            size={17}
                            className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform"
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>

          {/* ─── Sidebar: Direct Contact & Product Studio Proof (order-2 on mobile) ─── */}
          <div className="order-2 lg:order-1 lg:col-span-2 w-full space-y-5">
            {/* Approved Direct Contact Block */}
            <div
              className="rounded-3xl border border-[var(--color-border)] p-6 space-y-4 shadow-sm"
              style={{ backgroundColor: "var(--color-surface)" }}
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Mail size={18} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[var(--color-text-muted)] text-[10px] font-black uppercase tracking-widest mb-0.5">
                    Email
                  </p>
                  <a
                    href="mailto:hello@aformix.com"
                    className="text-[var(--color-text)] font-semibold text-sm hover:text-primary transition-colors"
                  >
                    hello@aformix.com
                  </a>
                </div>
              </div>

              <div className="border-t border-[var(--color-border)] opacity-60" />

              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Phone size={18} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[var(--color-text-muted)] text-[10px] font-black uppercase tracking-widest mb-0.5">
                    Direct Phone
                  </p>
                  <a
                    href="tel:+923019170936"
                    className="text-[var(--color-text)] font-semibold text-sm hover:text-primary transition-colors"
                  >
                    +92 301 9170936
                  </a>
                </div>
              </div>

              <div className="border-t border-[var(--color-border)] opacity-60" />

              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <MapPin size={18} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[var(--color-text-muted)] text-[10px] font-black uppercase tracking-widest mb-0.5">
                    Location
                  </p>
                  <p className="text-[var(--color-text)] font-semibold text-sm">
                    Lahore, Pakistan (UTC+5)
                  </p>
                </div>
              </div>

              <div className="border-t border-[var(--color-border)] opacity-60" />

              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Clock size={18} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[var(--color-text-muted)] text-[10px] font-black uppercase tracking-widest mb-0.5">
                    Response Commitment
                  </p>
                  <p className="text-[var(--color-text)] font-semibold text-sm">
                    We reply within one business day.
                  </p>
                </div>
              </div>
            </div>

            {/* Approved Product Studio Proof Block */}
            <div
              className="rounded-3xl border border-[var(--color-border)] p-6 shadow-sm space-y-3"
              style={{ backgroundColor: "var(--color-surface)" }}
            >
              <h3 className="text-xs font-black uppercase tracking-widest text-[var(--color-text)]">
                What we&apos;re building
              </h3>

              <p className="text-[var(--color-text-muted)] text-xs sm:text-sm leading-relaxed">
                Aformix is a product studio building its own software. Aforden is a multi-tenant field service management platform, and NYMBO is a household recurring-commitment app.
              </p>

              <div className="pt-1">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline group"
                >
                  <span>See our products</span>
                  <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
