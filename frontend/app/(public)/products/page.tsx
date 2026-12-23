import React from "react";
import { generateSEO } from "@/lib/seo";
import { getAllProducts } from "@/constants/productsData";
import ProductDiscoveryCard from "@/components/products/ProductDiscoveryCard";
import Divider from "@/components/Divider";
import { ShieldCheck } from "lucide-react";

export const metadata = generateSEO({
  title: "Aformix Products: NYMBO and Aforden SaaS in Development",
  description:
    "Software products built by Aformix: Aforden, a field service management product in private beta, and NYMBO, a household organizer app in development.",
  path: "/products",
  keywords: [
    "Aformix Products",
    "Aforden",
    "NYMBO",
    "Field Service Management Software",
    "Family Organizer App",
  ],
});

export default function ProductsPage() {
  const products = getAllProducts();

  return (
    <div className="min-h-screen pt-24 sm:pt-32 md:pt-36 pb-16 sm:pb-20 relative bg-[var(--color-bg)] text-[var(--color-text)] transition-colors duration-300">
      {/* 01 — PAGE TITLE & OVERVIEW */}
      <section className="relative w-full overflow-hidden" aria-labelledby="products-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24 relative">
          <div className="section-header-reveal flex flex-col items-center mb-10 sm:mb-12 md:mb-16 text-center max-w-3xl mx-auto">
            <h1 className="heading-2 mb-4 sm:mb-6" id="products-heading">
              Products built by Aformix
            </h1>
            <p className="text-[var(--color-text-muted)] text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed">
              Software products built by Aformix: Aforden, a field service management product in private beta, and NYMBO, a household organizer app in development.
            </p>
          </div>
        </div>
        <Divider />
      </section>

      {/* 02 — FLATTENED PRODUCT LIST */}
      <section className="py-8 sm:py-12 md:py-16 relative w-full overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            {products.map((product) => (
              <ProductDiscoveryCard key={product.id} product={product} />
            ))}
          </div>
        </div>
        <Divider />
      </section>

      {/* 03 — STUDIO STANDARD */}
      <section className="py-6 sm:py-8 md:py-12 relative w-full overflow-hidden" aria-labelledby="studio-standard-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24">
          <div className="product-studio-plate flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div
              className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#009FA8] to-transparent opacity-90"
              aria-hidden="true"
            />
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#009FA8]">
                <ShieldCheck size={16} />
                <span>Engineering Standard</span>
              </div>
              <h2 id="studio-standard-heading" className="text-lg sm:text-xl md:text-2xl font-black text-[#F4F1EA] tracking-tight">
                Built on Real Workflows &amp; Evidence
              </h2>
              <p className="text-xs sm:text-sm text-[#F4F1EA]/80 leading-relaxed">
                Aformix designs and builds software products and systems. Every product represents active engineering and purpose-built software.
              </p>
            </div>
            <div className="shrink-0 pt-2 md:pt-0">
              <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider px-3.5 py-2 rounded-lg bg-[#009FA8]/15 text-[#009FA8] border border-[#009FA8]/30">
                <span className="w-2 h-2 rounded-full bg-[#009FA8] animate-pulse" />
                Active Engineering
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
