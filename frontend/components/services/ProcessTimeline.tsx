'use client';

import React from "react";
import { motion } from "framer-motion";
import type { ServiceProcessStep } from "@/types/service";
import { iconMap } from "@/lib/iconMap";
import { Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Divider from "@/components/Divider";

interface ProcessTimelineProps {
  process: ServiceProcessStep[];
}

const ProcessTimeline: React.FC<ProcessTimelineProps> = ({ process }) => {
  if (!process || process.length === 0) return null;

  return (
    <section className="reveal section-padding relative overflow-hidden w-full" aria-labelledby="process-heading">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        {/* Header */}
        <div className="section-header-reveal flex flex-col items-center mb-16 text-center">
          <span className="text-primary font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
            How We Work
          </span>
          <h2 className="heading-2 mb-6" id="process-heading">
            Our Proven Process
          </h2>
          <p className="text-[var(--color-text-muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
            A structured approach that delivers consistent, high-quality results every time.
          </p>
        </div>

        {/* Desktop grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {process.map((step, index) => {
            const Icon: LucideIcon = iconMap[step.icon as keyof typeof iconMap] ?? Zap;
            return (
              <div
                key={step.id}
                className="relative flex flex-col items-center text-center group rounded-2xl border border-[var(--color-border)] hover:border-primary/50 bg-[var(--color-surface)] p-6 md:p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 h-full"
              >
                {/* Step number badge */}
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
                  <span className="bg-primary text-[#11134D] text-xs font-bold uppercase tracking-wider py-1 px-3.5 rounded-full shadow-sm whitespace-nowrap">
                    Step {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 mt-2 bg-primary/10 text-primary border border-primary/20 group-hover:bg-primary group-hover:text-[#11134D] transition-all duration-300">
                  {Icon && <Icon size={26} />}
                </div>

                <h3 className="text-lg font-bold mb-2 text-[var(--color-text)] group-hover:text-primary transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Mobile vertical timeline */}
        <div className="md:hidden max-w-lg mx-auto space-y-4">
          {process.map((step, index) => {
            const Icon: LucideIcon = iconMap[step.icon as keyof typeof iconMap] ?? Zap;
            return (
              <div
                key={step.id}
                className="flex items-start gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-primary/10 text-primary border border-primary/20">
                  {Icon && <Icon size={22} />}
                </div>

                <div className="pt-0.5">
                  <div className="text-xs font-black tracking-wider uppercase mb-1 text-primary">
                    Step {String(index + 1).padStart(2, "0")}
                  </div>
                  <h3 className="text-base font-bold mb-1 text-[var(--color-text)]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <Divider />
    </section>
  );
};

export default ProcessTimeline;
