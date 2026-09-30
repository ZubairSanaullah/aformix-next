'use client';

import Hero from "./Hero";
import TechMarquee from "./TechMarquee";
import About from "./About";
import Portfolio from "./Portfolio";
import Pricing from "./Pricing";
import Contact from "./Contact";

export default function HomeContent() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <About />
      <Portfolio />
      <Pricing />
      <Contact />
    </>
  );
}