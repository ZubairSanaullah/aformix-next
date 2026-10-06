'use client';

import React from "react";
import { motion } from "framer-motion";
import type { ServiceProcessStep } from "@/types/service";
import { iconMap } from "@/lib/iconMap";
import { Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ProcessTimelineProps {
  process: ServiceProcessStep[];
}

const ProcessTimeline: React.FC<ProcessTimelineProps> = ({ process }) => {
  if (!process || process.length === 0) return null;

  return (
    <section className="section-padding relative overflow-hidden w-full" aria-labelledby="process-heading">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        {/* Header */}
        <div className="section-header-reveal flex flex-col items-center mb-16 text-center">
          <span className="text-primary font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
            How We Work
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-2 mb-6"
            id="process-heading"
          >
            Our Proven Process
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[var(--color-text-muted)] text-base sm:text-lg max-w-2xl leading-relaxed"
          >
            A structured engineering process that delivers consistent, high-velocity outcomes.
          </motion.p>
        </div>

        {/* Desktop grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-7xl mx-auto">
          {process.map((step, index) => {
            const Icon: LucideIcon = iconMap[step.icon as keyof typeof iconMap] ?? Zap;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-900 border border-[var(--color-border)] rounded-2xl p-7 text-center relative group flex flex-col items-center justify-between shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                {/* Step number badge */}
                <div className="absolute -top-3.5 right-6 px-3 py-0.5 rounded-full text-xs font-black bg-[#11134D] text-white border border-white/20 dark:bg-primary dark:text-[#11134D] shadow-sm">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="w-full flex flex-col items-center">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 bg-primary/10 text-primary group-hover:bg-[#009FA8] group-hover:text-[#11134D] transition-colors duration-300 shrink-0">
                    {Icon && <Icon size={26} />}
                  </div>

                  <h3 className="text-lg font-bold mb-2 text-[var(--color-text)]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile vertical timeline */}
        <div className="md:hidden max-w-lg mx-auto space-y-4">
          {process.map((step, index) => {
            const Icon: LucideIcon = iconMap[step.icon as keyof typeof iconMap] ?? Zap;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="p-5 bg-white dark:bg-slate-900 border border-[var(--color-border)] rounded-2xl shadow-sm flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-primary/10 text-primary shrink-0">
                  {Icon && <Icon size={22} />}
                </div>

                <div className="flex-1">
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary mb-1">
                    Step {String(index + 1).padStart(2, "0")}
                  </div>
                  <h3 className="text-base font-bold mb-1 text-[var(--color-text)]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;
