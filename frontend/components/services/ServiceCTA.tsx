'use client';

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Check, Handshake, MessageSquare, Shield, Zap } from "lucide-react";
import Link from "next/link";

interface ServiceCTAProps {
  description?: string;
  contactHref?: string;
}

const ServiceCTA: React.FC<ServiceCTAProps> = ({
  description = "Get in touch today to discuss your project requirements and receive a custom proposal within 24 hours.",
  contactHref = "/contact",
}) => {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden w-full" aria-labelledby="cta-heading">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative rounded-3xl overflow-hidden p-8 sm:p-14 md:p-16 bg-[#11134D] text-[#F4F1EA] shadow-2xl border border-[rgba(17,19,77,0.18)] max-w-5xl mx-auto"
        >
          {/* Folio Grid Overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.06]"
            style={{
              backgroundSize: "32px 32px",
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center text-center">
            <span className="text-[#009FA8] font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
              Let&apos;s Build Together
            </span>

            <h2
              id="cta-heading"
              className="text-3xl sm:text-5xl font-black text-[#F4F1EA] mb-6 tracking-tight leading-[1.15]"
            >
              Ready to Transform Your Business?
            </h2>

            <p className="text-base sm:text-lg text-[rgba(244,241,234,0.8)] max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
              {description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
              <Link href={contactHref} className="w-full sm:w-auto">
                <button
                  type="button"
                  className="w-full sm:w-auto bg-[#009FA8] text-[#11134D] hover:bg-[#008F9C] font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-xl inline-flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <Calendar size={18} />
                  <span>Book a Consultation</span>
                  <ArrowRight size={18} />
                </button>
              </Link>

              <Link href={contactHref} className="w-full sm:w-auto">
                <button
                  type="button"
                  className="w-full sm:w-auto border border-white/20 text-[#F4F1EA] hover:bg-white/10 font-semibold text-sm px-8 py-4 rounded-xl inline-flex items-center justify-center gap-2 transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <MessageSquare size={18} className="text-white/70" />
                  <span>Request a Proposal</span>
                </button>
              </Link>
            </div>

            {/* Trust signals */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 w-full border-t border-white/10 pt-8">
              {[
                { label: "Structured Scoping", icon: Handshake },
                { label: "Transparent Process", icon: Shield },
                { label: "Prompt Communication", icon: Check },
                { label: "High Code Standards", icon: Zap },
              ].map((trust) => {
                const IconComponent = trust.icon;
                return (
                  <div key={trust.label} className="flex flex-col items-center gap-2 text-white/70">
                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shadow-sm text-[#009FA8]">
                      <IconComponent size={18} />
                    </div>
                    <span className="text-xs font-semibold text-[#F4F1EA] text-center">{trust.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceCTA;
