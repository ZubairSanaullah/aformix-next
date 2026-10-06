'use client';

import React from "react";
import { motion } from "framer-motion";
import type { ServiceProblem } from "@/types/service";
import SectionBadge from "@/components/services/SectionBadge";
import { fadeUp, scrollViewport } from "@/utils/animations";
import { iconMap } from "@/lib/iconMap";
import { AlertTriangle } from "lucide-react";

interface ProblemSectionProps {
  problems: ServiceProblem[];
}

const ProblemSection: React.FC<ProblemSectionProps> = ({ problems }) => {
  if (!problems || problems.length === 0) return null;

  return (
    <section
      className="section-padding relative overflow-hidden w-full"
      aria-labelledby="challenges-heading"
    >
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="section-header-reveal flex flex-col items-center mb-16 text-center">
          <span className="text-[#E05252] dark:text-red-400 font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
            Common Challenges
          </span>
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            className="heading-2 mb-6"
            id="challenges-heading"
          >
            Sound Familiar?
          </motion.h2>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
            className="text-[var(--color-text-muted)] text-base sm:text-lg max-w-2xl leading-relaxed"
          >
            These are the most common obstacles we see businesses struggling with.{" "}
            <span className="text-primary font-semibold">
              We know exactly how to solve them.
            </span>
          </motion.p>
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
              <motion.div
                key={problem.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-white dark:bg-slate-900 border border-[var(--color-border)] rounded-2xl p-7 sm:p-8 transition-all duration-300 hover:shadow-xl relative group flex flex-col justify-between overflow-hidden shadow-sm"
              >
                {/* Step number watermark */}
                <div
                  className="absolute top-6 right-6 text-5xl font-black text-[#11134D]/5 dark:text-white/5 select-none pointer-events-none"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-red-500/10 text-[#E05252] group-hover:scale-105 transition-transform shrink-0">
                    {Icon && <Icon size={24} />}
                  </div>

                  <h3 className="text-xl font-bold mb-3 text-[var(--color-text)]">
                    {problem.title}
                  </h3>
                  <p className="leading-relaxed text-sm sm:text-base text-[var(--color-text-muted)]">
                    {problem.description}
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

export default ProblemSection;
