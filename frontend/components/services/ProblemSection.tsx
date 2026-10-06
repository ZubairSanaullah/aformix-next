'use client';

import React from "react";
import { motion } from "framer-motion";
import type { ServiceProblem } from "@/types/service";
import { iconMap } from "@/lib/iconMap";
import { AlertTriangle } from "lucide-react";
import Divider from "@/components/Divider";

interface ProblemSectionProps {
  problems: ServiceProblem[];
}

const ProblemSection: React.FC<ProblemSectionProps> = ({ problems }) => {
  if (!problems || problems.length === 0) return null;

  return (
    <section
      id="challenges"
      className="reveal section-padding relative overflow-hidden w-full"
      aria-labelledby="problems-heading"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="section-header-reveal flex flex-col items-center mb-16 text-center">
          <span className="text-primary font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
            Common Challenges
          </span>
          <h2 className="heading-2 mb-6" id="problems-heading">
            Sound Familiar?
          </h2>
          <p className="text-[var(--color-text-muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
            These are the most common obstacles we see businesses struggling with.{" "}
            <span className="text-primary font-semibold">
              We know exactly how to solve them.
            </span>
          </p>
        </div>

        <div
          className={`grid gap-6 sm:gap-8 ${
            problems.length === 2
              ? "md:grid-cols-2 max-w-3xl mx-auto"
              : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {problems.map((problem, index) => {
            const Icon = iconMap[problem.icon as keyof typeof iconMap] ?? AlertTriangle;

            return (
              <div
                key={problem.id}
                className="relative flex flex-col justify-between rounded-2xl border border-[var(--color-border)] hover:border-red-500/40 bg-[var(--color-surface)] p-6 md:p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 group"
              >
                {/* Step number watermark */}
                <div
                  className="absolute top-6 right-6 text-4xl sm:text-5xl font-black opacity-10 select-none pointer-events-none text-[var(--color-text)]"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-red-500/10 text-red-500 border border-red-500/20 group-hover:scale-105 transition-transform shrink-0">
                    {Icon && <Icon size={24} />}
                  </div>

                  <h3 className="text-xl font-bold mb-3 text-[var(--color-text)] group-hover:text-red-500 transition-colors">
                    {problem.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
                    {problem.description}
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

export default ProblemSection;
