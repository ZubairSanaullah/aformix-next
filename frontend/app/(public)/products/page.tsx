import React from "react";
import { generateSEO } from "@/lib/seo";
import { getProductsByCategory } from "@/constants/productsData";
import ProductsHero from "@/components/products/ProductsHero";
import ProductDiscoveryCard from "@/components/products/ProductDiscoveryCard";
import { Smartphone, Layers, ShieldCheck } from "lucide-react";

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
    <div className="min-h-screen">
      {/* 01 — HERO */}
      <ProductsHero />

      {/* 02 — MOBILE APPS */}
      {mobileApps.length > 0 && (
        <section id="mobile-apps" className="py-16 md:py-24 border-t border-[var(--color-glass-border)]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl mb-12">
              <div className="flex items-center gap-2 text-xs font-mono text-[var(--color-primary)] uppercase tracking-wider mb-2">
                <Smartphone size={14} />
                <span>01 — Category</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold text-[var(--color-text)] mb-3">
                Mobile Applications
              </h2>
              <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
                Focused mobile experiences designed to coordinate personal obligations and shared domestic commitments.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {mobileApps.map((product) => (
                <ProductDiscoveryCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 03 — SOFTWARE */}
      {softwareProducts.length > 0 && (
        <section id="software" className="py-16 md:py-24 border-t border-[var(--color-glass-border)]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl mb-12">
              <div className="flex items-center gap-2 text-xs font-mono text-[var(--color-primary)] uppercase tracking-wider mb-2">
                <Layers size={14} />
                <span>02 — Category</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold text-[var(--color-text)] mb-3">
                Software &amp; Platforms
              </h2>
              <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
                Enterprise platforms and operations software engineered to solve demanding, real-world workflows.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {softwareProducts.map((product) => (
                <ProductDiscoveryCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 04 — GAMES (Only rendered when proprietary games exist) */}
      {gameProducts.length > 0 && (
        <section id="games" className="py-16 md:py-24 border-t border-[var(--color-glass-border)]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl mb-12">
              <div className="text-xs font-mono text-[var(--color-primary)] uppercase tracking-wider mb-2">
                03 — Category
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold text-[var(--color-text)] mb-3">
                Games
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {gameProducts.map((product) => (
                <ProductDiscoveryCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Studio Statement / Engineering Principle */}
      <section className="py-16 md:py-20 border-t border-[var(--color-glass-border)] bg-[var(--color-surface)]/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mx-auto p-8 rounded-2xl glass-effect border border-[var(--color-glass-border)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--color-primary)]">
                <ShieldCheck size={16} />
                <span>Product Studio Standard</span>
              </div>
              <h3 className="text-lg font-bold text-[var(--color-text)]">
                Built on Real Workflows &amp; Evidence
              </h3>
              <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed max-w-xl">
                Aformix does not publish speculative mockups or unverified claims. Every product in our ecosystem represents active engineering, verifiable platform architecture, and purpose-built software.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
