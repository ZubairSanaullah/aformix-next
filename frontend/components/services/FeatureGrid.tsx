'use client';

import React, { useState } from "react";
import { motion } from "framer-motion";
import type { ServiceFeature } from "@/types/service";
import SectionBadge from "@/components/services/SectionBadge";
import {
  staggerContainer,
  staggerItem,
  scrollViewport,
} from "@/utils/animations";
import { iconMap } from "@/lib/iconMap";
import { Zap } from "lucide-react";

interface FeatureGridProps {
  features: ServiceFeature[];
}

const FeatureGrid: React.FC<FeatureGridProps> = ({ features }) => {
  if (!features || features.length === 0) return null;

  const gridCols =
    features.length <= 2
      ? "md:grid-cols-2 max-w-2xl mx-auto"
      : features.length === 3
      ? "md:grid-cols-3"
      : features.length <= 6
      ? "md:grid-cols-2 lg:grid-cols-3"
      : "md:grid-cols-2 lg:grid-cols-4";

  return (
    <section id="features" className="section-padding relative w-full" aria-labelledby="features-heading">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="section-header-reveal flex flex-col items-center mb-16 text-center">
          <span className="text-primary font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
            Core Capabilities
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-2 mb-6"
            id="features-heading"
          >
            Everything You Need
          </motion.h2>
          <p className="text-[var(--color-text-muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
            Engineered for resilience, performance, and long-term architectural clarity.
          </p>
        </div>

        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          className={`grid gap-6 sm:gap-8 ${gridCols}`}
        >
          {features.map((feature) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap] ?? Zap;

            return (
              <motion.div
                key={feature.id}
                variants={staggerItem}
                className="bg-white dark:bg-slate-900 border border-[var(--color-border)] hover:border-[#009FA8]/50 rounded-2xl p-7 sm:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative group overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-primary/10 text-primary group-hover:bg-[#009FA8] group-hover:text-[#11134D] transition-colors duration-300 shrink-0">
                    {Icon && <Icon size={24} />}
                  </div>

                  <h3 className="text-xl font-bold mb-3 text-[var(--color-text)] group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="leading-relaxed text-sm sm:text-base text-[var(--color-text-muted)]">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default FeatureGrid;
