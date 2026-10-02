'use client';

import React from "react";
import Link from "next/link";
import AnalyticsLink from "@/components/analytics/AnalyticsLink";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Divider from "./Divider";
import { engagementPaths } from "../constants/pricingData";

interface PricingProps {
  headingLevel?: "h1" | "h2";
}

const Pricing: React.FC<PricingProps> = ({ headingLevel = "h2" }) => {
  const HeadingTag = headingLevel;
  return (
    <section id="pricing" className="section-padding relative overflow-hidden w-full" aria-labelledby="ways-to-work-heading">
      <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-primary/10 blur-3xl opacity-70 -z-10" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-secondary/10 blur-3xl opacity-50 -z-10" aria-hidden="true" />
      
      <div className="max-w-7xl mx-auto relative z-10 px-4 sm:px-8 lg:px-24">
        {/* Section Heading */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-primary font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
            Engagement Paths
          </span>
          <HeadingTag className="heading-2 mb-6" id="ways-to-work-heading">
            Ways to Work With Aformix
          </HeadingTag>
          <p className="text-[var(--color-text-muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
            From new products to existing systems, we build, rebuild, and extend digital products around the problem at hand.
          </p>
        </div>

        {/* Engagement Cards Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch"
        >
          {engagementPaths.map((path) => (
            <article
              key={path.id}
              className={`relative flex flex-col rounded-2xl border p-6 md:p-8 transition-all duration-300 ${
                path.recommended
                  ? "border-primary shadow-[0_20px_60px_rgba(39,184,144,0.15)] ring-1 ring-primary/30"
                  : "border-[var(--color-border)] hover:border-[var(--color-border-hover)] hover:shadow-lg"
              }`}
              style={{ backgroundColor: 'var(--color-surface)' }}
            >
              {/* Recommended / Most Relevant Badge */}
              {path.recommended && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
                  <span className="bg-[var(--color-primary)] text-white text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-full shadow-md whitespace-nowrap">
                    Recommended
                  </span>
                </div>
              )}
              
              {/* Title */}
              <h3 className="text-2xl font-black tracking-wider text-[var(--color-text)] uppercase mb-3 mt-1">
                {path.title}
              </h3>

              {/* Situation Description */}
              <p className="text-[var(--color-text-muted)] text-sm sm:text-base leading-relaxed mb-6 min-h-[48px]">
                {path.description}
              </p>

              {/* Divider */}
              <div className="border-t border-[var(--color-border)] mb-6" />

              {/* Capabilities List */}
              <ul className="flex-grow space-y-3.5 mb-8">
                {path.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 text-[var(--color-primary)] shrink-0" aria-hidden="true"/>
                    <span className="text-sm text-[var(--color-text)] leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <AnalyticsLink
                href={path.href}
                className={`w-full text-center block py-3.5 px-6 rounded-xl font-semibold text-sm transition-all duration-300 ${
                  path.recommended
                    ? "bg-gradient-to-br from-[var(--color-primary)] to-[#10b981] text-white shadow-[0_12px_35px_rgba(49,185,143,0.4)] hover:shadow-[0_16px_40px_rgba(49,185,143,0.6)] transform hover:-translate-y-1"
                    : "border border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-primary)] hover:text-white hover:border-transparent shadow-sm hover:shadow-[0_16px_40px_rgba(49,185,143,0.4)] transform hover:-translate-y-1"
                }`}
                eventName="cta_click"
                eventParams={{
                  button: path.cta,
                  location: "ways_to_work",
                }}
                trackCta
                ctaName={path.cta}
                ctaLocation="ways_to_work"
              >
                {path.cta}
              </AnalyticsLink>
            </article>
          ))}
        </motion.div>

        {/* Browse Capabilities Link */}
        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)] hover:underline transition-all"
          >
            Browse capabilities
          </Link>
        </div>
      </div>
      <Divider />
    </section>
  );
};

export default Pricing;
