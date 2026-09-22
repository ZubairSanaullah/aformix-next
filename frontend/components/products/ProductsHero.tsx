import React from "react";
import Link from "next/link";
import { ArrowDown, Smartphone, Layers } from "lucide-react";
import { getProductCategories } from "@/constants/productsData";

export default function ProductsHero() {
  const categories = getProductCategories().filter((cat) => cat.count > 0);

  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[var(--color-primary)]/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-[var(--color-secondary)]/10 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-effect border border-[var(--color-glass-border)] text-xs font-semibold text-[var(--color-primary)] mb-6 reveal">
            <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] animate-pulse" />
            AFORMIX PRODUCT STUDIO
          </div>

          {/* Headline */}
          <h1 className="heading-1 mb-6 reveal">
            Software and applications engineered with purpose.
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed mb-8 reveal">
            Aformix designs, builds, and operates proprietary digital products.
            From mobile utilities that streamline daily domestic commitments to
            enterprise software platforms coordinating complex field operations,
            every product is built on real workflows and deterministic architecture.
          </p>

          {/* Quick Category Anchors */}
          {categories.length > 0 && (
            <div className="flex flex-wrap items-center gap-3 reveal">
              {categories.map((cat) => {
                const Icon = cat.id === "mobile-apps" ? Smartphone : Layers;
                return (
                  <a
                    key={cat.id}
                    href={`#${cat.id}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-effect border border-[var(--color-glass-border)] text-xs font-semibold text-[var(--color-text)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)]/30 transition-all"
                  >
                    <Icon size={14} className="text-[var(--color-primary)]" />
                    <span>{cat.label}</span>
                    <ArrowDown size={12} className="text-[var(--color-text-muted)]" />
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
