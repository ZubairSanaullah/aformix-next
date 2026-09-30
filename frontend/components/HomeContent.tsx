'use client';

import Hero from "./Hero";
import ProductsSection from "./ProductsSection";
import Portfolio from "./Portfolio";
import Pricing from "./Pricing";
import About from "./About";
import TechMarquee from "./TechMarquee";
import Contact from "./Contact";

export default function HomeContent() {
  return (
    <>
      <Hero />
      <ProductsSection />
      <Portfolio />
      <Pricing />
      <About />
      <TechMarquee />
      <Contact />
    </>
  );
}