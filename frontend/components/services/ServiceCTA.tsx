'use client';

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Check, Handshake, MessageSquare, Shield, Zap } from "lucide-react";
import Link from "next/link";
import Divider from "@/components/Divider";

interface ServiceCTAProps {
  description?: string;
  contactHref?: string;
}

const ServiceCTA: React.FC<ServiceCTAProps> = ({
  description = "Get in touch today to discuss your project requirements and receive a custom proposal within 24 hours.",
  contactHref = "/contact",
}) => {
  return (
    <section
      id="service-cta"
      className="reveal section-padding relative overflow-hidden w-full"
      aria-labelledby="cta-heading"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div
          className="relative rounded-2xl md:rounded-3xl overflow-hidden p-8 md:p-16 border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl"
        >
          {/* Subtle ambient glow */}
          <div
            className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/10 blur-3xl opacity-60 pointer-events-none -z-10"
            aria-hidden="true"
          />
          <div
            className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-secondary/10 blur-3xl opacity-40 pointer-events-none -z-10"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center text-center">
            <span className="text-primary font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
              Let&apos;s Build Together
            </span>

            <h2 className="heading-2 mb-6" id="cta-heading">
              Ready to Transform Your Business?
            </h2>

            <p className="text-base sm:text-lg text-[var(--color-text-muted)] max-w-2xl leading-relaxed mb-10">
              {description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
              <Link href={contactHref} className="btn-service-proposal w-full sm:w-auto">
                <Calendar size={18} className="relative z-10" />
                <span>Book a Free Consultation</span>
                <ArrowRight size={18} className="relative z-10 transition-transform" />
              </Link>

              <Link href={contactHref} className="btn-service-secondary w-full sm:w-auto">
                <MessageSquare size={18} />
                <span>Request a Proposal</span>
              </Link>
            </div>

            {/* Trust signals */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14 w-full border-t border-[var(--color-border)] pt-10">
              {[
                { label: "Structured Scoping", icon: "🤝" },
                { label: "Transparent Process", icon: "🛡️" },
                { label: "Prompt Communication", icon: "⚡" },
                { label: "High Code Standards", icon: "⭐" },
              ].map((trust) => (
                <div key={trust.label} className="flex flex-col items-center gap-3 text-[var(--color-text-muted)]">
                  <div className="w-12 h-12 rounded-xl bg-[var(--color-surface-elevated)] flex items-center justify-center text-xl border border-[var(--color-border)] shadow-sm">
                    {trust.icon}
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-center text-[var(--color-text)]">
                    {trust.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Divider />
    </section>
  );
};

export default ServiceCTA;
