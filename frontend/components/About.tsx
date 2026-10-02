'use client';

import React from "react";
import Link from "next/link";
import Divider from "./Divider";
import { ArrowRight } from "lucide-react";

interface AboutProps {
  showLink?: boolean;
  headingLevel?: "h1" | "h2";
  showDetails?: boolean;
}

const About: React.FC<AboutProps> = ({
  showLink = true,
  headingLevel = "h2",
  showDetails = false,
}) => {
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
          {showDetails && (
            <div className="mt-12 text-left space-y-10">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-text)] mb-4">
                  What we&apos;re building
                </h2>
                <p className="text-[var(--color-text-muted)] text-lg leading-relaxed mb-4">
                  Aformix is a product studio. We design and build our own software products. Two are in development right now:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-[var(--color-text-muted)] text-lg leading-relaxed">
                  <li>
                    <Link
                      href="/products/aforden"
                      className="text-primary hover:underline font-medium"
                    >
                      Aforden
                    </Link>{" "}
                    is field-service operations software for dispatch, scheduling, work orders, and invoicing.
                  </li>
                  <li>
                    <Link
                      href="/products/nymbo"
                      className="text-primary hover:underline font-medium"
                    >
                      NYMBO
                    </Link>{" "}
                    is a mobile-first app for managing household recurring commitments and shared obligations.
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-text)] mb-4">
                  How we work
                </h2>
                <p className="text-[var(--color-text-muted)] text-lg leading-relaxed">
                  We build in the open. That means we share what is working, what isn&apos;t, and what we changed along the way, instead of presenting only finished results. Both products are still in development, and we say so.
                </p>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-text)] mb-4">
                  Working with us
                </h2>
                <p className="text-[var(--color-text-muted)] text-lg leading-relaxed">
                  Alongside our own products, we take on engagements that fall into three paths: Build a new product from an idea, Rebuild a system that needs a better version, or Scale an existing team with added engineering capacity. See how we work together on the{" "}
                  <Link
                    href="/pricing"
                    className="text-primary hover:underline font-medium"
                  >
                    pricing page
                  </Link>
                  , or get in touch through the{" "}
                  <Link
                    href="/contact"
                    className="text-primary hover:underline font-medium"
                  >
                    contact page
                  </Link>
                  .
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      <Divider />
    </section>
  );
};

export default About;
