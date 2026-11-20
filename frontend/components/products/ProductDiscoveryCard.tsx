import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types/product";
import {
  Smartphone,
  Layers,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";

interface ProductDiscoveryCardProps {
  product: Product;
}

export default function ProductDiscoveryCard({
  product,
}: ProductDiscoveryCardProps) {
  const isMobile = product.category === "mobile-apps";
  const IconComponent = isMobile ? Smartphone : Layers;

  const isStatusInDev =
    product.status === "in-development" ||
    product.statusLabel?.toLowerCase().includes("dev");

  const categoryLabel =
    product.id === "aforden"
      ? "Field Service Management"
      : product.id === "nymbo"
      ? "Family Organizer"
      : "Software";

  return (
    <article className="card-premium group relative flex flex-col justify-between border border-[var(--color-glass-border)] shadow-xl hover:shadow-2xl p-5 sm:p-7 md:p-8 rounded-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
      {/* Signature Folio top subtle teal highlight */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#009FA8] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        aria-hidden="true"
      />

      <div>
        {/* Top bar: Logo/Icon, category, and status pill */}
        <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
          <div className="flex items-center gap-3 sm:gap-3.5 min-w-0 flex-1">
            <div
              data-cursor-hidden="true"
              data-product-logo="true"
              className="product-logo relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-md ring-1 ring-black/10 dark:ring-white/10 flex items-center justify-center bg-gradient-to-br from-white/10 to-transparent"
            >
              {product.logo ? (
                <Image
                  src={product.logo}
                  alt={`${product.name} logo`}
                  width={56}
                  height={56}
                  className="w-full h-full object-cover rounded-2xl pointer-events-none"
                  priority
                />
              ) : (
                <div className="w-full h-full bg-[#009FA8]/10 text-[#009FA8] flex items-center justify-center">
                  <IconComponent size={24} />
                </div>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-[11px] font-mono tracking-wider uppercase text-[#009FA8] font-bold block truncate">
                {categoryLabel}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] group-hover:text-[#009FA8] transition-colors tracking-tight truncate">
                {product.name}
              </h3>
            </div>
          </div>

          {/* Status Badge */}
          <span
            className={`text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider border shrink-0 self-start ${
              isStatusInDev
                ? "bg-cyan-500/10 text-[#009FA8] dark:text-cyan-400 border-[#009FA8]/25"
                : "bg-amber-500/10 text-amber-500 dark:text-amber-400 border-amber-500/25"
            }`}
          >
            {product.statusLabel || product.status}
          </span>
        </div>

        {/* Tagline / Positioning */}
        <p className="text-sm sm:text-base font-semibold text-[var(--color-text)] mb-2.5 sm:mb-3 leading-snug">
          {product.tagline}
        </p>

        {/* Summary Description */}
        <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed mb-5 sm:mb-6">
          {product.summary}
        </p>

        {/* Key Capabilities / Highlights */}
        <div className="pt-4 sm:pt-5 pb-5 sm:pb-6 border-t border-[var(--color-glass-border)]">
          <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--color-text-muted)] font-bold mb-3">
            Key Capabilities
          </p>
          <ul className="space-y-2 sm:space-y-2.5">
            {product.highlights.map((highlight, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed"
              >
                <CheckCircle2
                  size={15}
                  className="text-[#009FA8] shrink-0 mt-0.5"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-4 sm:pt-5 border-t border-[var(--color-glass-border)] flex flex-wrap items-center gap-2.5 sm:gap-3">
        <Link
          href={product.route}
          className="btn-product-primary w-full sm:w-auto text-center shrink-0"
        >
          <span>Explore {product.name}</span>
          <ArrowRight size={13} />
        </Link>

        {product.id === "nymbo" && (
          <Link
            href="/nymbo/beta"
            className="inline-flex min-h-[44px] items-center text-xs sm:text-sm font-semibold text-[#4A2E4F] hover:text-[#3C5B4E] underline underline-offset-4 font-['Plus_Jakarta_Sans',sans-serif] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E] focus-visible:ring-offset-2 rounded"
          >
            Apply for the NYMBO private beta
          </Link>
        )}

        {product.externalUrl && (
          <a
            href={product.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-product-secondary w-full sm:w-auto text-center max-w-full"
          >
            <span className="truncate">
              Visit{" "}
              {"subdomain" in product && product.subdomain
                ? product.subdomain
                : product.name}
            </span>
            <ExternalLink size={13} className="shrink-0" />
          </a>
        )}
      </div>
    </article>
  );
}
