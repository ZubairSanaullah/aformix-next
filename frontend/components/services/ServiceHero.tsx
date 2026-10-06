'use client';

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Zap, CheckCircle2, Cpu } from "lucide-react";
import Link from "next/link";
import type { HeroVariant } from "@/constants/serviceNav";
import { heroStagger, heroItem } from "@/utils/animations";
import dynamic from "next/dynamic";

const ServiceHeroIllustration = dynamic(
  () => import("@/components/services/ServiceHeroIllustration"),
  {
    ssr: false,
  }
);
import gsap from "gsap";

interface ServiceHeroProps {
  badge: string;
  headline: string;
  valueProposition?: string;
  description: string;
  heroVariant?: HeroVariant;
  contactHref?: string;
}

/* ── Mini Particle Field ── */
const ParticleField: React.FC = () => {
  const particles = [
    { id: 1, x: 10, y: 20, size: 2, duration: 20, delay: 1, opacity: 0.2 },
    { id: 2, x: 25, y: 70, size: 3, duration: 24, delay: 3, opacity: 0.15 },
    { id: 3, x: 40, y: 35, size: 1.5, duration: 18, delay: 2, opacity: 0.25 },
    { id: 4, x: 60, y: 80, size: 2.5, duration: 22, delay: 5, opacity: 0.18 },
    { id: 5, x: 75, y: 25, size: 2, duration: 26, delay: 4, opacity: 0.22 },
  ];
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-primary animate-float"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

const ServiceHero: React.FC<ServiceHeroProps> = ({
  badge,
  headline,
  valueProposition,
  description,
  heroVariant = "code",
  contactHref = "/contact",
}) => {
  const heroRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const hero = heroRef.current;
    if (!hero) return;
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    hero.style.setProperty("--mouse-x", x.toFixed(4));
    hero.style.setProperty("--mouse-y", y.toFixed(4));
  };

  const handleMouseLeave = () => {
    const hero = heroRef.current;
    if (!hero) return;
    gsap.to(hero, {
      "--mouse-x": 0,
      "--mouse-y": 0,
      duration: 0.8,
      ease: "power2.out",
    });
  };

  return (
    <section
      ref={heroRef}
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden min-h-[85vh] flex items-center bg-[var(--color-bg)]"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Homepage Subtle Architectural Grid */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundSize: "32px 32px",
          backgroundImage:
            "linear-gradient(to right, rgba(17, 19, 77, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(17, 19, 77, 0.035) 1px, transparent 1px)",
        }}
      />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT — editorial copy */}
          <motion.div
            variants={heroStagger}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            {/* Eyebrow badge — mirrors homepage editorial style */}
            <motion.div variants={heroItem} className="mb-4">
              <span className="text-[#009FA8] dark:text-primary font-black tracking-[0.35em] uppercase inline-block text-xs sm:text-sm">
                {badge}
              </span>
            </motion.div>

            {/* Headline — Outfit font heading-1 */}
            <motion.h1
              variants={heroItem}
              className="heading-1 mb-5 text-center lg:text-left text-[var(--color-text)]"
            >
              {headline}
            </motion.h1>

            {valueProposition && (
              <motion.p
                variants={heroItem}
                className="text-xl md:text-2xl font-semibold mb-5 text-[#009FA8] dark:text-primary text-center lg:text-left"
              >
                {valueProposition}
              </motion.p>
            )}

            <motion.p
              variants={heroItem}
              className="text-base sm:text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0 text-center lg:text-left text-[var(--color-text-muted)]"
            >
              {description}
            </motion.p>

            {/* CTAs matching homepage buttons */}
            <motion.div
              variants={heroItem}
              className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4 mb-10"
            >
              <Link
                href={contactHref}
                className="w-full sm:w-auto text-center bg-[#009FA8] text-[#11134D] hover:bg-[#008F9C] font-bold text-sm uppercase tracking-wider px-7 py-3.5 rounded-xl inline-flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Get a Free Proposal</span>
                <ArrowRight size={16} />
              </Link>

              <button
                type="button"
                className="w-full sm:w-auto text-center border border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-border)]/20 font-semibold text-sm px-7 py-3.5 rounded-xl transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer"
                onClick={() =>
                  document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Explore Features
              </button>
            </motion.div>

            {/* Trust badges — crisp editorial chips */}
            <motion.div
              variants={heroItem}
              className="flex flex-wrap gap-2.5 justify-center lg:justify-start"
            >
              {[
                { icon: <Zap size={14} />, label: "Fast Delivery" },
                { icon: <CheckCircle2 size={14} />, label: "Production Ready" },
                { icon: <Cpu size={14} />, label: "Modern Stack" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/70 dark:bg-slate-800/70 border border-[var(--color-border)] text-[var(--color-text-muted)] shadow-sm backdrop-blur-sm"
                >
                  <span className="text-[#009FA8] dark:text-primary">{item.icon}</span>
                  <span>{item.label}</span>
                </div>
              ))}
            </motion.div>

            {/* Scroll hint */}
            <motion.div
              variants={heroItem}
              className="hidden lg:flex flex-col items-start gap-1.5 mt-10 text-[var(--color-text-muted)] opacity-70"
            >
              <span className="text-[11px] font-bold tracking-widest uppercase">Scroll to explore</span>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronDown size={18} />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* RIGHT — illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 0.61, 0.36, 1] }}
            className="w-full flex items-center justify-center"
          >
            <ServiceHeroIllustration variant={heroVariant} />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ServiceHero;
