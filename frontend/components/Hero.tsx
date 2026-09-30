'use client';

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import AnalyticsLink from "@/components/analytics/AnalyticsLink";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* ───────────────────── Background Particles ───────────────────── */
const ParticleField: React.FC = () => {
  const particles = React.useMemo(() => {
    return Array.from({ length: 16 }, (_, i) => ({
      id: i,
      x: Math.floor(Math.random() * 100),
      y: Math.floor(Math.random() * 100),
      size: Math.floor(Math.random() * 3 + 1),
      duration: Math.floor(Math.random() * 20 + 20),
      delay: Math.floor(Math.random() * 10),
      opacity: Number((Math.random() * 0.3 + 0.1).toFixed(2)),
    }));
  }, []);

  return (
    <div className="hero-particles" aria-hidden="true">
      {particles.map((p) => (
        <div
          key={p.id}
          className="hero-particle"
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

/* ───────────────────────── MAIN HERO ───────────────────────── */
const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  // Mouse move handler for premium 3D parallax layers using client measurements
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const hero = heroRef.current;
    if (!hero) return;
    const width = hero.offsetWidth || window.innerWidth;
    const height = hero.offsetHeight || window.innerHeight;
    const x = e.clientX / width - 0.5; // -0.5 to 0.5
    const y = e.clientY / height - 0.5; // -0.5 to 0.5

    // Apply values to CSS custom variables for performant CSS transition transforms
    hero.style.setProperty("--mouse-x", x.toFixed(3));
    hero.style.setProperty("--mouse-y", y.toFixed(3));
  };

  const handleMouseLeave = () => {
    const hero = heroRef.current;
    if (!hero) return;
    // Reset values smoothly
    gsap.to(hero, {
      "--mouse-x": 0,
      "--mouse-y": 0,
      duration: 0.8,
      ease: "power2.out",
    });
  };

  useGSAP(() => {
    // Entrance Timeline - LCP optimized: headline stays visible
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.fromTo(".hero-badge", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 })
      .fromTo(".hero-title-chunk", { y: 24 }, { y: 0, duration: 0.7, stagger: 0.08 }, "-=0.4")
      .fromTo(".hero-description", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.4")
      .fromTo(".hero-cta-btn", { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1 }, "-=0.3")
      .fromTo(".mascot-outer-container", { scale: 0.95, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, ease: "power3.out" }, "-=0.7");

    // Scroll ScrollTrigger Animations
    // 1. Mascot floats upward and scales up slightly
    gsap.to(".mascot-wrapper", {
      y: -100,
      scale: 1.05,
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1.2,
      }
    });

    // 2. Glowing Rings scale and rotate faster on scroll
    gsap.to(".glowing-rings-inner", {
      rotation: 180,
      scale: 1.15,
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1,
      }
    });
  }, { scope: heroRef });

  return (
    <section
      ref={heroRef}
      id="hero"
      className="hero-section"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Hero section"
    >
      {/* ── Background Design Layers ── */}
      <div className="hero-bg-grid" aria-hidden="true" />
      <div className="hero-bg-glow hero-bg-glow--1" aria-hidden="true" />
      <div className="hero-bg-glow hero-bg-glow--2" aria-hidden="true" />
      <div className="hero-bg-glow hero-bg-glow--3" aria-hidden="true" />
      <div className="hero-bg-streak hero-bg-streak--1" aria-hidden="true" />
      <div className="hero-bg-streak hero-bg-streak--2" aria-hidden="true" />
      <ParticleField />

      {/* ── Main Content Container ── */}
      <div className="hero-container">
        <div className="hero-grid">

          {/* LEFT SIDE: Brand & Value Prop */}
          <div className="hero-left">
            {/* Premium Badge */}
            <p className="hero-badge">
              <span className="hero-badge-pulse" />
              <span className="hero-badge-text">Product studio</span>
            </p>

            {/* Headline */}
            <h1 className="hero-headline">
              <span className="hero-title-chunk">We build software</span>
              <br />
              <span className="hero-headline-gradient">
                <span className="hero-title-chunk">products, systems,</span>
              </span>
              <br />
              <span className="hero-title-chunk">and IP.</span>
            </h1>

            {/* Subheadline */}
            <p className="hero-description text-xl text-[var(--color-text-muted)] leading-relaxed max-w-xl">
              Aformix builds its own software products and takes on selected engineering engagements: Build, Rebuild, and Scale.
            </p>

            {/* CTA Buttons */}
            <div className="hero-cta-group">
              <AnalyticsLink
                href="/#pricing"
                className="hero-cta-btn hero-cta-primary"
                eventName="cta_click"
                eventParams={{
                  button: "hero_ways_to_work",
                  location: "homepage",
                }}
                trackCta
                ctaName="hero_ways_to_work"
                ctaLocation="hero"
              >
                <span>See ways to work</span>
                <ArrowRight size={18} className="hero-cta-arrow" />
              </AnalyticsLink>
              <AnalyticsLink
                href="/products"
                className="hero-cta-btn hero-cta-secondary"
                eventName="cta_click"
                eventParams={{
                  button: "hero_see_products",
                  location: "homepage",
                }}
                trackCta
                ctaName="hero_see_products"
                ctaLocation="hero"
              >
                <span>See our products</span>
                <ArrowRight size={16} />
              </AnalyticsLink>
            </div>
          </div>

          {/* RIGHT SIDE: Interactive Mascot Orbit Centerpiece */}
          <div className="hero-right">

            {/* Animated Glowing Rings behind Orbit */}
            <div className="glowing-rings-container" aria-hidden="true">
              <div className="glowing-rings-inner">
                <div className="glowing-ring glowing-ring--1" />
                <div className="glowing-ring glowing-ring--2" />
                <div className="glowing-ring glowing-ring--3" />
              </div>
            </div>

            {/* Orbit Mascot Canvas Wrapper */}
            <div className="mascot-outer-container">
              <div className="mascot-wrapper">
                <video
                  src="/vid/orbit.mp4"
                  aria-hidden="true"
                  tabIndex={-1}
                  className="mascot-video-element overflow-hidden object-cover"
                  style={{ borderRadius: "30px" }}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                />
              </div>
            </div>

          </div>

        </div>
      </div>

    </section>
  );
};

export default Hero;
