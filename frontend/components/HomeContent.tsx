'use client';

import React, { useRef } from "react";
import Hero from "./Hero";
import ProductsSection from "./ProductsSection";
import Pricing from "./Pricing";
import About from "./About";
import dynamic from "next/dynamic";
import { useHomeGsapReveal } from "@/hooks/useHomeGsapReveal";

const Contact = dynamic(() => import("./Contact"), { ssr: true });
const TechMarquee = dynamic(() => import("./TechMarquee"), { ssr: true });

export default function HomeContent() {
  const containerRef = useRef<HTMLDivElement>(null);
  useHomeGsapReveal(containerRef);

  return (
    <div ref={containerRef} className="home-content-wrapper">
      <Hero />
      <ProductsSection />
      <Pricing />
      <About />
      <TechMarquee />
      <Contact />
    </div>
  );
}