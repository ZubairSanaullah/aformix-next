'use client';

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { getAllProducts } from "@/constants/productsData";
import Divider from "./Divider";
import { ArrowRight } from "lucide-react";

const ProductsSection: React.FC = () => {
  const products = getAllProducts();

  return (
    <section id="products" className="reveal section-padding relative w-full overflow-hidden" aria-labelledby="products-heading">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative">
        <div className="section-header-reveal flex flex-col items-center mb-16 text-center">
          <span className="text-primary font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
            Products
          </span>
          <h2 className="heading-2 mb-6" id="products-heading">
            Products we&apos;re building
          </h2>
          <p className="text-[var(--color-text-muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
            Our own products. Not client work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {products.map((product) => (
            <Link
              key={product.id}
              href={product.route}
              className="card-premium border border-[var(--color-glass-border)] shadow-2xl p-6 sm:p-8 rounded-2xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 block group"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3.5 sm:gap-4">
                    {product.logo && (
                      <div
                        data-cursor-hidden="true"
                        data-product-logo="true"
                        className="product-logo relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-md ring-1 ring-black/10 dark:ring-white/10 flex items-center justify-center bg-gradient-to-br from-white/10 to-transparent"
                      >
                        <Image
                          src={product.logo}
                          alt={`${product.name} logo`}
                          width={56}
                          height={56}
                          className="w-full h-full object-cover rounded-2xl pointer-events-none"
                        />
                      </div>
                    )}
                    <div>
                      <span className="text-[11px] font-mono tracking-wider uppercase text-primary font-bold block mb-0.5">
                        {product.id === "aforden"
                          ? "Field Service Management"
                          : product.id === "nymbo"
                          ? "Family Organizer"
                          : "Software"}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] group-hover:text-primary transition-colors tracking-tight">
                        {product.name}
                      </h3>
                    </div>
                  </div>
                  {product.statusLabel && (
                    <span className="text-xs px-2.5 py-1 rounded-full font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shrink-0">
                      {product.statusLabel}
                    </span>
                  )}
                </div>
                <p className="text-[var(--color-text-muted)] text-sm sm:text-base leading-relaxed">
                  {product.tagline}
                </p>
              </div>

              <div className="pt-5 mt-6 border-t border-[var(--color-glass-border)] flex items-center justify-between text-xs sm:text-sm font-semibold text-primary">
                <span>Explore {product.name}</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
      <Divider />
    </section>
  );
};

export default ProductsSection;
