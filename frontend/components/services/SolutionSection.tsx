'use client';

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, BarChart3, ShieldCheck } from "lucide-react";
import type { ServiceSolution } from "@/types/service";

interface SolutionSectionProps {
  solution: ServiceSolution;
}

const SolutionSection: React.FC<SolutionSectionProps> = ({ solution }) => {
  return (
    <section className="section-padding relative overflow-hidden w-full">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-14 xl:gap-20">
          {/* Left – text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="w-full lg:w-1/2"
          >
            <span className="text-primary font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
              Our Approach
            </span>

            <h2 className="heading-2 text-left mb-6 text-[var(--color-text)]">
              {solution.title}
            </h2>

            <p className="text-base sm:text-lg leading-relaxed mb-8 text-[var(--color-text-muted)]">
              {solution.description}
            </p>

            <ul className="space-y-4">
              {solution.benefits.map((benefit, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.12 + index * 0.08 }}
                  className="flex items-center gap-3.5"
                >
                  <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 bg-[#009FA8]/15 text-[#009FA8] dark:text-primary">
                    <CheckCircle2 size={16} />
                  </div>
                  <span className="font-medium text-sm sm:text-base text-[var(--color-text)]">
                    {benefit}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right – Folio isometric architecture visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-1/2 relative h-[420px] lg:h-[500px] flex items-center justify-center"
            style={{ perspective: 1000 }}
          >
            {/* 3D Floating Isometric Cards Container */}
            <motion.div
              className="relative w-full max-w-[320px] aspect-[3/4]"
              style={{ transformStyle: "preserve-3d" }}
              animate={{ rotateY: [-10, 10, -10], rotateX: [8, 16, 8] }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Base layer */}
              <div
                className="absolute inset-0 rounded-3xl bg-white dark:bg-slate-900 border border-[var(--color-border)] shadow-xl"
                style={{ transform: "translateZ(0px)" }}
              >
                <div className="p-6 h-full flex flex-col justify-between">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-[#009FA8]/15 text-[#009FA8] dark:text-primary border border-[#009FA8]/20">
                    <ShieldCheck size={24} />
                  </div>
                  <div className="space-y-3 opacity-60">
                    <div className="h-3 w-3/4 rounded bg-[var(--color-border)]" />
                    <div className="h-3 w-1/2 rounded bg-[var(--color-border)]" />
                    <div className="h-3 w-5/6 rounded bg-[var(--color-border)]" />
                  </div>
                </div>
              </div>

              {/* Middle layer card */}
              <motion.div
                className="absolute top-12 -right-12 w-64 h-52 rounded-2xl bg-white dark:bg-slate-800 border border-[var(--color-border)] p-5 shadow-2xl"
                style={{ transform: "translateZ(50px)" }}
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#009FA8]/15 text-[#009FA8]">
                    <BarChart3 size={18} />
                  </div>
                  <div>
                    <div className="h-2.5 w-20 rounded bg-[var(--color-border)] mb-1.5" />
                    <div className="h-2 w-12 rounded bg-[var(--color-border)] opacity-60" />
                  </div>
                </div>
                {/* Chart bars */}
                <div className="flex items-end justify-between gap-2 h-20 mt-4">
                  {[40, 70, 45, 90, 60, 85].map((h, i) => (
                    <motion.div
                      key={i}
                      className="w-full rounded-t-sm bg-[#009FA8]"
                      initial={{ height: "0%" }}
                      whileInView={{ height: `${h}%` }}
                      transition={{ duration: 0.8, delay: 0.4 + i * 0.08 }}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Top floating pill */}
              <motion.div
                className="absolute -bottom-6 -left-6 w-56 rounded-2xl bg-[#11134D] text-white border border-white/10 p-4 shadow-2xl"
                style={{ transform: "translateZ(100px)" }}
                animate={{ y: [8, -8, 8] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center bg-[#009FA8] text-[#11134D] shrink-0 font-bold">
                    <CheckCircle2 size={18} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white mb-0.5">System Optimal</div>
                    <div className="text-[11px] text-white/60">All services verified</div>
                  </div>
                </div>
              </motion.div>

            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
