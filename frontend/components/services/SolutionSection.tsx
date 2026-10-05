'use client';

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, BarChart3, ShieldCheck } from "lucide-react";
import type { ServiceSolution } from "@/types/service";
import Divider from "@/components/Divider";

interface SolutionSectionProps {
  solution: ServiceSolution;
}

const SolutionSection: React.FC<SolutionSectionProps> = ({ solution }) => {
  return (
    <section className="reveal section-padding relative overflow-hidden w-full" aria-labelledby="solution-heading">
      {/* Decorative ambient background */}
      <div
        className="absolute -top-32 -right-32 w-80 h-80 rounded-full opacity-15 pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--color-primary), transparent 70%)", filter: "blur(70px)" }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, #11134D, transparent 70%)", filter: "blur(70px)" }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 xl:gap-24">
          {/* Left – text */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <span className="text-primary font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
              Our Approach
            </span>

            <h2 className="heading-2 text-center lg:text-left mb-6" id="solution-heading">
              {solution.title}
            </h2>

            <p className="text-base sm:text-lg leading-relaxed mb-10 text-[var(--color-text-muted)]">
              {solution.description}
            </p>

            <ul className="space-y-4 text-left max-w-lg mx-auto lg:mx-0">
              {solution.benefits.map((benefit, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3.5"
                >
                  <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 bg-primary/10 text-primary border border-primary/20">
                    <CheckCircle2 size={16} />
                  </div>
                  <span className="font-semibold text-sm sm:text-base text-[var(--color-text)]">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right – innovative abstract visual */}
          <div
            className="w-full lg:w-1/2 relative h-[450px] lg:h-[550px] flex items-center justify-center"
            style={{ perspective: 1000 }}
          >
            {/* Background glowing orb */}
            <motion.div
              className="absolute w-64 h-64 rounded-full"
              style={{ background: "radial-gradient(circle, var(--color-primary), transparent 70%)", filter: "blur(80px)", opacity: 0.18 }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.18, 0.35, 0.18] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* 3D Floating Isometric Cards Container */}
            <motion.div
              className="relative w-full max-w-[320px] aspect-[3/4]"
              style={{ transformStyle: "preserve-3d" }}
              animate={{ rotateY: [-12, 12, -12], rotateX: [10, 18, 10] }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Base layer */}
              <div
                className="absolute inset-0 rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] shadow-xl"
                style={{ transform: "translateZ(0px)" }}
              >
                <div className="p-6 h-full flex flex-col justify-between opacity-80">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-primary/10 text-primary border border-primary/20">
                    <ShieldCheck size={24} />
                  </div>
                  <div className="space-y-3">
                    <div className="h-3 w-3/4 rounded opacity-20 bg-[var(--color-text)]" />
                    <div className="h-3 w-1/2 rounded opacity-20 bg-[var(--color-text)]" />
                    <div className="h-3 w-5/6 rounded opacity-20 bg-[var(--color-text)]" />
                  </div>
                </div>
              </div>

              {/* Middle layer card */}
              <motion.div
                className="absolute top-12 -right-16 w-64 h-52 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] p-5 shadow-2xl"
                style={{
                  transform: "translateZ(60px)",
                }}
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-primary/10 text-primary border border-primary/20">
                    <BarChart3 size={20} />
                  </div>
                  <div>
                    <div className="h-3 w-20 rounded opacity-20 mb-2 bg-[var(--color-text)]" />
                    <div className="h-2 w-12 rounded opacity-10 bg-[var(--color-text)]" />
                  </div>
                </div>
                {/* Chart bars */}
                <div className="flex items-end justify-between gap-2 h-20 mt-4">
                  {[40, 70, 45, 90, 60, 85].map((h, i) => (
                    <motion.div
                      key={i}
                      className="w-full rounded-t-sm"
                      style={{ background: "linear-gradient(to top, var(--color-primary), rgba(0, 159, 168, 0.2))" }}
                      initial={{ height: "0%" }}
                      whileInView={{ height: `${h}%` }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Top floating elements */}
              <motion.div
                className="absolute -bottom-8 -left-8 w-60 h-auto rounded-2xl bg-[var(--color-surface-elevated)] border border-[var(--color-border)] p-4 shadow-2xl"
                style={{
                  transform: "translateZ(120px)",
                }}
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-primary text-[#11134D]">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-bold mb-0.5 text-[var(--color-text)]">System Optimal</div>
                    <div className="text-xs text-[var(--color-text-muted)]">All components calibrated</div>
                  </div>
                </div>
              </motion.div>

            </motion.div>
          </div>
        </div>
      </div>
      <Divider />
    </section>
  );
};

export default SolutionSection;
