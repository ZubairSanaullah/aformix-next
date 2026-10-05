'use client';

import React, { useRef } from "react";
import Hero from "./Hero";
import ProductsSection from "./ProductsSection";
import Portfolio from "./Portfolio";
import Pricing from "./Pricing";
import About from "./About";
import TechMarquee from "./TechMarquee";
import Contact from "./Contact";
import { useHomeGsapReveal } from "@/hooks/useHomeGsapReveal";

export default function HomeContent() {
  const containerRef = useRef<HTMLDivElement>(null);
  useHomeGsapReveal(containerRef);

  return (
    <div ref={containerRef} className="home-content-wrapper">
      <Hero />
      <ProductsSection />
      <Portfolio />
      <Pricing />
      <About />
      <TechMarquee />
      <Contact />
    </div>
  );
}