'use client';

import React from "react";
import Link from "next/link";
import Divider from "./Divider";
import { ArrowRight } from "lucide-react";

interface AboutProps {
  showLink?: boolean;
  headingLevel?: "h1" | "h2";
}

const About: React.FC<AboutProps> = ({ showLink = true, headingLevel = "h2" }) => {
  const HeadingTag = headingLevel;

  return (
    <section id="about" className="reveal section-padding relative overflow-hidden w-full" aria-labelledby="about-heading">
      <div 
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[var(--color-bg)] to-transparent pointer-events-none"
      />
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-primary font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
            About Aformix
          </span>
          <HeadingTag className="heading-2 mb-6" id="about-heading">
            A product studio that builds in the open.
          </HeadingTag>
          <p className="text-[var(--color-text-muted)] text-lg leading-relaxed mb-8">
            Aformix builds software, systems, and digital products, and shares the real process instead of polished claims.
          </p>
          {showLink && (
            <div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] glass-effect px-6 py-3 text-sm font-semibold text-[var(--color-text)] transition-all duration-300 hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)]"
              >
                <span>More about us</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </div>
      </div>
      <Divider />
    </section>
  );
};

export default About;
