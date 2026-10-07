import React from "react";
import { generateSEO } from "@/lib/seo";
import { getProductsByCategory } from "@/constants/productsData";
import ProductDiscoveryCard from "@/components/products/ProductDiscoveryCard";
import Divider from "@/components/Divider";
import { Smartphone, Layers, ShieldCheck, ArrowDown } from "lucide-react";

export const metadata = generateSEO({
  title: "Products & Software Systems | Aformix",
  description:
    "Explore proprietary software platforms and mobile applications engineered by Aformix — from field-service operations to household commitment management.",
  path: "/products",
  keywords: [
    "Aformix Products",
    "NYMBO",
    "Aforden",
    "Software Studio",
    "Mobile Applications",
    "Field Service Software",
    "Product Engineering",
  ],
});

export default function ProductsPage() {
  const mobileApps = getProductsByCategory("mobile-apps");
  const softwareProducts = getProductsByCategory("software");
  const gameProducts = getProductsByCategory("games");

  return (
    <main className="min-h-screen pt-28 sm:pt-32 md:pt-36 pb-20 relative bg-[var(--color-bg)] text-[var(--color-text)] transition-colors duration-300">
      {/* 01 — PAGE TITLE & OVERVIEW (MATCHES HOMEPAGE SECTION STYLE, NO HERO) */}
      <section className="relative w-full overflow-hidden" aria-labelledby="products-heading">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative">
          <div className="section-header-reveal flex flex-col items-center mb-12 md:mb-16 text-center max-w-3xl mx-auto">
            <span className="text-primary font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
              Aformix Product Studio
            </span>
            <h1 className="heading-2 mb-6" id="products-heading">
              Products we&apos;re building
            </h1>
            <p className="text-[var(--color-text-muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
              Our own products. Not client work. We design, engineer, and operate proprietary digital products built on real workflows and deterministic architecture.
            </p>

            {/* Quick Category Anchors matching homepage pill navigation */}
            <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
              {mobileApps.length > 0 && (
                <a
                  href="#mobile-apps"
                  className="product-category-anchor"
                >
                  <Smartphone size={14} className="text-[#009FA8]" />
                  <span>Mobile Apps ({mobileApps.length})</span>
                  <ArrowDown size={12} className="text-[var(--color-text-muted)]" />
                </a>
              )}
              {softwareProducts.length > 0 && (
                <a
                  href="#software"
                  className="product-category-anchor"
                >
                  <Layers size={14} className="text-[#009FA8]" />
                  <span>Software &amp; Platforms ({softwareProducts.length})</span>
                  <ArrowDown size={12} className="text-[var(--color-text-muted)]" />
                </a>
              )}
            </div>
          </div>
        </div>
        <Divider />
      </section>

      {/* 02 — MOBILE APPS */}
      {mobileApps.length > 0 && (
        <section id="mobile-apps" className="py-12 md:py-16 relative w-full overflow-hidden" aria-labelledby="mobile-apps-heading">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
            <div className="max-w-3xl mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--color-border)] glass-effect text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-[var(--color-text)] mb-3">
                <Smartphone size={13} className="text-[#009FA8]" />
                <span>01 &mdash; Category</span>
              </div>
              <h2 id="mobile-apps-heading" className="text-2xl sm:text-4xl font-black text-[var(--color-text)] tracking-tight mb-3">
                Mobile Applications
              </h2>
              <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
                Focused mobile experiences designed to coordinate personal obligations and shared domestic commitments.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {mobileApps.map((product) => (
                <ProductDiscoveryCard key={product.id} product={product} />
              ))}
            </div>
          </div>
          <Divider />
        </section>
      )}

      {/* 03 — SOFTWARE & PLATFORMS */}
      {softwareProducts.length > 0 && (
        <section id="software" className="py-12 md:py-16 relative w-full overflow-hidden" aria-labelledby="software-heading">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
            <div className="max-w-3xl mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--color-border)] glass-effect text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-[var(--color-text)] mb-3">
                <Layers size={13} className="text-[#009FA8]" />
                <span>02 &mdash; Category</span>
              </div>
              <h2 id="software-heading" className="text-2xl sm:text-4xl font-black text-[var(--color-text)] tracking-tight mb-3">
                Software &amp; Platforms
              </h2>
              <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
                Enterprise platforms and operations software engineered to solve demanding, real-world workflows.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {softwareProducts.map((product) => (
                <ProductDiscoveryCard key={product.id} product={product} />
              ))}
            </div>
          </div>
          <Divider />
        </section>
      )}

      {/* 04 — GAMES (Only rendered when proprietary games exist) */}
      {gameProducts.length > 0 && (
        <section id="games" className="py-12 md:py-16 relative w-full overflow-hidden" aria-labelledby="games-heading">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
            <div className="max-w-3xl mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--color-border)] glass-effect text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-[var(--color-text)] mb-3">
                <span>03 &mdash; Category</span>
              </div>
              <h2 id="games-heading" className="text-2xl sm:text-4xl font-black text-[var(--color-text)] tracking-tight mb-3">
                Games
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {gameProducts.map((product) => (
                <ProductDiscoveryCard key={product.id} product={product} />
              ))}
            </div>
          </div>
          <Divider />
        </section>
      )}

      {/* 05 — STUDIO STATEMENT / ENGINEERING PRINCIPLE */}
      <section className="py-8 md:py-12 relative w-full overflow-hidden" aria-labelledby="studio-standard-heading">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="product-studio-plate flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            {/* Signature Folio architectural top highlight */}
            <div
              className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#009FA8] to-transparent opacity-90"
              aria-hidden="true"
            />
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#009FA8]">
                <ShieldCheck size={16} />
                <span>Product Studio Standard</span>
              </div>
              <h3 id="studio-standard-heading" className="text-xl sm:text-2xl font-black text-[#F4F1EA] tracking-tight">
                Built on Real Workflows &amp; Evidence
              </h3>
              <p className="text-xs sm:text-sm text-[#F4F1EA]/80 leading-relaxed">
                Aformix does not publish speculative mockups or unverified claims. Every product in our ecosystem represents active engineering, verifiable platform architecture, and purpose-built software.
              </p>
            </div>
            <div className="shrink-0 pt-2 md:pt-0">
              <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider px-3.5 py-2 rounded-lg bg-[#009FA8]/15 text-[#009FA8] border border-[#009FA8]/30">
                <span className="w-2 h-2 rounded-full bg-[#009FA8] animate-pulse" />
                Deterministic Architecture
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
