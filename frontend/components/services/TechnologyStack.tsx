'use client';

import React from "react";
import { motion } from "framer-motion";
import type { ServiceTechStack } from "@/types/service";
import { iconMap } from "@/lib/iconMap";
import { LucideIcon, Zap } from "lucide-react";

interface TechnologyStackProps {
  techStack: ServiceTechStack[];
}

const TechnologyStack: React.FC<TechnologyStackProps> = ({ techStack }) => {
  if (!techStack || techStack.length === 0) return null;

  return (
    <section className="section-padding relative overflow-hidden w-full" aria-labelledby="tech-heading">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        {/* Header */}
        <div className="section-header-reveal flex flex-col items-center mb-16 text-center">
          <span className="text-primary font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
            Technology Stack
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-2 mb-6"
            id="tech-heading"
          >
            Tools We Master
          </motion.h2>
          <p className="text-[var(--color-text-muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
            Modern, proven technologies chosen for performance, longevity, and ecosystem strength.
          </p>
        </div>

        <div className="space-y-12 max-w-5xl mx-auto">
          {techStack.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: catIdx * 0.1 }}
            >
              <h3 className="text-center text-xs font-black tracking-[0.25em] uppercase mb-6 text-[var(--color-text-muted)]">
                {category.category}
              </h3>

              <div className="flex flex-wrap justify-center gap-3">
                {category.technologies.map((tech, tIdx) => {
                  const Icon: LucideIcon = iconMap[(tech.icon ?? "Zap") as keyof typeof iconMap] ?? Zap;
                  return (
                    <motion.div
                      key={tIdx}
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.2 }}
                      className="bg-white dark:bg-slate-900 border border-[var(--color-border)] hover:border-[#009FA8]/50 shadow-sm hover:shadow-md rounded-xl px-5 py-3 flex items-center gap-3 cursor-default transition-all duration-200"
                    >
                      {Icon && <Icon className="text-[#009FA8] dark:text-primary shrink-0" size={18} />}
                      <span className="font-semibold text-sm text-[var(--color-text)]">
                        {tech.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnologyStack;
