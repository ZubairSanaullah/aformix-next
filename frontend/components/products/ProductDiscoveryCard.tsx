import React from "react";
import Link from "next/link";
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

  return (
    <article className="card-premium group relative flex flex-col justify-between border border-[var(--color-glass-border)] shadow-xl hover:shadow-2xl p-6 sm:p-8 rounded-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
      {/* Signature Folio top subtle teal highlight */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#009FA8] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        aria-hidden="true"
      />

      <div>
        {/* Top bar: Icon, category, and status pill */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-[#009FA8]/10 text-[#009FA8] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <IconComponent size={24} />
            </div>
            <div>
              <span className="text-[11px] font-mono tracking-wider uppercase text-[#009FA8] font-bold">
                {product.category === "mobile-apps"
                  ? "Mobile Application"
                  : product.category === "software"
                  ? "Software Platform"
                  : "Game"}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] group-hover:text-[#009FA8] transition-colors tracking-tight">
                {product.name}
              </h3>
            </div>
          </div>

          {/* Status Badge */}
          <span
            className={`text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider border ${
              isStatusInDev
                ? "bg-cyan-500/10 text-[#009FA8] dark:text-cyan-400 border-[#009FA8]/25"
                : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25"
            }`}
          >
            {product.statusLabel || product.status}
          </span>
        </div>

        {/* Tagline / Positioning */}
        <p className="text-base font-semibold text-[var(--color-text)] mb-3 leading-snug">
          {product.tagline}
        </p>

        {/* Summary Description */}
        <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-6">
          {product.summary}
        </p>

        {/* Key Capabilities / Highlights */}
        <div className="pt-5 pb-6 border-t border-[var(--color-glass-border)]">
          <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--color-text-muted)] font-bold mb-3">
            Key Capabilities
          </p>
          <ul className="space-y-2.5">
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
      <div className="pt-5 border-t border-[var(--color-glass-border)] flex flex-wrap items-center gap-3">
        <Link
          href={product.route}
          className="btn-product-primary"
        >
          <span>Explore {product.name}</span>
          <ArrowRight size={13} />
        </Link>

        {product.externalUrl && (
          <a
            href={product.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-product-secondary"
          >
            <span>
              Visit{" "}
              {product.category === "software" && product.subdomain
                ? product.subdomain
                : "Live Site"}
            </span>
            <ExternalLink size={13} />
          </a>
        )}
      </div>
    </article>
  );
}
