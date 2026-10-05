'use client';

import React from "react";
import Link from "next/link";
import { getAllProducts } from "@/constants/productsData";
import Divider from "./Divider";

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
              className="card-premium border border-[var(--color-glass-border)] shadow-2xl p-8 rounded-2xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 block group"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <h3 className="text-2xl font-bold text-[var(--color-text)] group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  {product.statusLabel && (
                    <span className="text-xs px-2.5 py-1 rounded-full font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      {product.statusLabel}
                    </span>
                  )}
                </div>
                <p className="text-[var(--color-text-muted)] text-sm sm:text-base leading-relaxed">
                  {product.tagline}
                </p>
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
