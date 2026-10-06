'use client';

import React from "react";
import { motion } from "framer-motion";
import type { ServiceBenefit } from "@/types/service";
import { TrendingUp } from "lucide-react";

interface BenefitsSectionProps {
  benefits: ServiceBenefit[];
}

const BenefitsSection: React.FC<BenefitsSectionProps> = ({ benefits }) => {
  if (!benefits || benefits.length === 0) return null;

  return (
    <section className="section-padding relative overflow-hidden w-full" aria-labelledby="outcomes-heading">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="section-header-reveal flex flex-col items-center mb-16 text-center">
          <span className="text-primary font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
            Measurable Impact
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-2 mb-6"
            id="outcomes-heading"
          >
            Key Outcomes & Value
          </motion.h2>
          <p className="text-[var(--color-text-muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
            Real-world business advantages delivered through engineered precision and reliability.
          </p>
        </div>

        <div className={`grid gap-6 sm:gap-8 ${benefits.length <= 2 ? "md:grid-cols-2 max-w-3xl mx-auto" : "md:grid-cols-3"}`}>
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white dark:bg-slate-900 border border-[var(--color-border)] rounded-2xl p-7 sm:p-8 text-center shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative group overflow-hidden"
            >
              {/* Metric */}
              {benefit.metric && (
                <div className="mb-4">
                  <span className="text-5xl sm:text-6xl font-black tracking-tight text-[#009FA8] dark:text-primary">
                    {benefit.metric}
                  </span>
                  {benefit.metricLabel && (
                    <div className="text-xs font-bold tracking-widest uppercase mt-2 text-[var(--color-text-muted)]">
                      {benefit.metricLabel}
                    </div>
                  )}
                </div>
              )}

              <h3 className="text-lg font-bold mb-3 text-[var(--color-text)]">
                {benefit.title}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
