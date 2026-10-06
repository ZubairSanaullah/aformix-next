'use client';

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Zap, CheckCircle2, Cpu } from "lucide-react";
import Link from "next/link";
import type { HeroVariant } from "@/constants/serviceNav";
import { heroStagger, heroItem } from "@/utils/animations";
import dynamic from "next/dynamic";
import Divider from "@/components/Divider";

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

      {/* Animated glow blobs matching homepage palette */}
      <motion.div
        className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0, 159, 168, 0.14) 0%, transparent 70%)" }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute bottom-[-10%] right-[-10%] w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(17, 19, 77, 0.10) 0%, transparent 70%)" }}
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute top-[40%] left-[40%] w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0, 159, 168, 0.08) 0%, transparent 70%)" }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        aria-hidden="true"
      />

      <ParticleField />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT — editorial copy */}
          <motion.div
            variants={heroStagger}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            {/* Premium badge — mirrors home page hero badge */}
            <motion.div variants={heroItem} className="inline-flex items-center gap-2 mb-6">
              <div
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-black tracking-[0.25em] uppercase"
                style={{
                  background: "rgba(0, 159, 168, 0.10)",
                  border: "1px solid rgba(0, 159, 168, 0.3)",
                  color: "var(--color-primary)",
                }}
              >
                <span
                  className="w-2 h-2 rounded-full bg-primary"
                  style={{ animation: "pulse 2s cubic-bezier(0.4,0,0.6,1) infinite" }}
                />
                <span>{badge}</span>
              </div>
            </motion.div>

            {/* Headline — balanced editorial scale matching 2-column hero layout */}
            <motion.h1
              variants={heroItem}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[2.65rem] xl:text-[3.25rem] font-black tracking-tight leading-[1.12] mb-6 text-[var(--color-text)] text-center lg:text-left"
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
              className="text-lg md:text-xl leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0 text-center lg:text-left text-[var(--color-text-muted)]"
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
                className="btn-service-proposal group"
              >
                <span>Get a Free Proposal</span>
                <ArrowRight
                  size={16}
                  className="transition-transform"
                />
              </Link>

              <button
                className="btn-service-secondary"
                onClick={() =>
                  document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                <span>Explore Features</span>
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
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-muted)] shadow-sm"
                >
                  <span className="text-primary">{item.icon}</span>
                  <span>{item.label}</span>
                </div>
              ))}
            </motion.div>

            {/* Scroll hint */}
            <motion.div
              variants={heroItem}
              className="hidden lg:flex flex-col items-start gap-2 mt-12 text-[var(--color-text-muted)]"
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

        {/* Mobile scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="flex lg:hidden flex-col items-center gap-2 mt-8 text-[var(--color-text-muted)]"
        >
          <span className="text-xs font-medium tracking-widest uppercase">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown size={20} />
          </motion.div>
        </motion.div>
      </div>
      <Divider />
    </section>
  );
};

export default ServiceHero;
