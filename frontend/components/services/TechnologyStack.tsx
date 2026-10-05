'use client';

import React from "react";
import { motion } from "framer-motion";
import type { ServiceTechStack } from "@/types/service";
import { iconMap } from "@/lib/iconMap";
import { LucideIcon, Zap } from "lucide-react";
import Divider from "@/components/Divider";

interface TechnologyStackProps {
  techStack: ServiceTechStack[];
}

const TechnologyStack: React.FC<TechnologyStackProps> = ({ techStack }) => {
  if (!techStack || techStack.length === 0) return null;

  return (
    <section className="reveal section-padding relative overflow-hidden w-full" aria-labelledby="tech-heading">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        {/* Header */}
        <div className="section-header-reveal flex flex-col items-center mb-16 text-center">
          <span className="text-primary font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
            Technology Stack
          </span>
          <h2 className="heading-2 mb-6" id="tech-heading">
            Tools We Master
          </h2>
          <p className="text-[var(--color-text-muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
            Modern, battle-tested technologies selected for speed, security, and long-term maintainability.
          </p>
        </div>

        <div className="space-y-12 max-w-5xl mx-auto">
          {techStack.map((category, catIdx) => (
            <div
              key={catIdx}
            >
              <h3 className="text-center text-xs font-black tracking-[0.3em] uppercase mb-6 text-[var(--color-text-muted)]">
                {category.category}
              </h3>

              <div className="flex flex-wrap justify-center gap-3">
                {category.technologies.map((tech, tIdx) => {
                  const Icon: LucideIcon = iconMap[(tech.icon ?? "Zap") as keyof typeof iconMap] ?? Zap;
                  return (
                    <div
                      key={tIdx}
                      className="flex items-center gap-3 px-5 py-3 rounded-xl border border-[var(--color-border)] hover:border-primary/50 bg-[var(--color-surface)] shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 cursor-default group"
                    >
                      {Icon && <Icon className="text-primary group-hover:scale-110 transition-transform" size={20} />}
                      <span className="font-semibold text-sm text-[var(--color-text)]">
                        {tech.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Divider />
    </section>
  );
};

export default TechnologyStack;
