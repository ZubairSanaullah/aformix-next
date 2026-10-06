'use client';

import React from "react";
import { motion } from "framer-motion";
import type { ServiceFeature } from "@/types/service";
import {
  staggerContainer,
  staggerItem,
  scrollViewport,
} from "@/utils/animations";
import { iconMap } from "@/lib/iconMap";
import { Zap } from "lucide-react";
import Divider from "@/components/Divider";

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
    <section id="features" className="reveal section-padding relative overflow-hidden w-full" aria-labelledby="features-heading">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="section-header-reveal flex flex-col items-center mb-16 text-center">
          <span className="text-primary font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
            Core Capabilities
          </span>
          <h2 className="heading-2 mb-6" id="features-heading">
            Everything You Need
          </h2>
          <p className="text-[var(--color-text-muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
            Engineered for performance, scalability, and seamless integration with your existing stack.
          </p>
        </div>

        <div className={`grid gap-6 ${gridCols}`}>
          {features.map((feature) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap] ?? Zap;

            return (
              <div
                key={feature.id}
                className="relative group rounded-2xl border border-[var(--color-border)] hover:border-primary/50 bg-[var(--color-surface)] p-6 md:p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-primary/10 text-primary border border-primary/20 group-hover:bg-primary group-hover:text-[#11134D] transition-all duration-300">
                  {Icon && <Icon size={24} />}
                </div>

                <h3 className="text-xl font-bold mb-3 text-[var(--color-text)] group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
      <Divider />
    </section>
  );
};

export default FeatureGrid;
