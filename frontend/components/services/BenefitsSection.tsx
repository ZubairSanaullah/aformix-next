'use client';

import React from "react";
import { motion } from "framer-motion";
import type { ServiceBenefit } from "@/types/service";
import Divider from "@/components/Divider";

interface BenefitsSectionProps {
  benefits: ServiceBenefit[];
}

const BenefitsSection: React.FC<BenefitsSectionProps> = ({ benefits }) => {
  if (!benefits || benefits.length === 0) return null;

  return (
    <section className="reveal section-padding relative overflow-hidden w-full" aria-labelledby="benefits-heading">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="section-header-reveal flex flex-col items-center mb-16 text-center">
          <span className="text-primary font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
            Proven Value
          </span>
          <h2 className="heading-2 mb-6" id="benefits-heading">
            Measurable Results
          </h2>
          <p className="text-[var(--color-text-muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
            Targeted engineering outcomes designed to reduce friction, cut overhead, and accelerate growth.
          </p>
        </div>

        <div className={`grid gap-6 ${benefits.length <= 2 ? "md:grid-cols-2 max-w-3xl mx-auto" : "md:grid-cols-3"}`}>
          {benefits.map((benefit) => (
            <div
              key={benefit.id}
              className="relative rounded-2xl border border-[var(--color-border)] hover:border-primary/50 bg-[var(--color-surface)] p-6 md:p-8 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 group"
            >
              {/* Metric */}
              {benefit.metric && (
                <div className="mb-4">
                  <span className="text-5xl md:text-6xl font-black tracking-tight text-primary">
                    {benefit.metric}
                  </span>
                  {benefit.metricLabel && (
                    <div className="text-xs font-bold tracking-widest uppercase mt-2 text-[var(--color-text-muted)]">
                      {benefit.metricLabel}
                    </div>
                  )}
                </div>
              )}

              <h3 className="text-xl font-bold mb-3 text-[var(--color-text)] group-hover:text-primary transition-colors">
                {benefit.title}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      <Divider />
    </section>
  );
};

export default BenefitsSection;
