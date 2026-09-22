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
    <div className="card-premium group relative flex flex-col justify-between border border-[var(--color-glass-border)] bg-[var(--color-surface)]/60 backdrop-blur-xl transition-all duration-500 hover:border-[var(--color-primary)]/40 hover:shadow-2xl">
      <div>
        {/* Top bar: Icon, category, and status pill */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <IconComponent size={24} />
            </div>
            <div>
              <span className="text-[11px] font-mono tracking-wider uppercase text-[var(--color-text-muted)]">
                {product.category === "mobile-apps"
                  ? "Mobile Application"
                  : product.category === "software"
                  ? "Software Platform"
                  : "Game"}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-text)]">
                {product.name}
              </h3>
            </div>
          </div>

          {/* Status Badge */}
          <span
            className={`text-xs px-2.5 py-1 rounded-full font-medium border ${
              isStatusInDev
                ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/20"
                : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
            }`}
          >
            {product.statusLabel || product.status}
          </span>
        </div>

        {/* Tagline / Positioning */}
        <p className="text-base font-medium text-[var(--color-text)] mb-3 leading-snug">
          {product.tagline}
        </p>

        {/* Summary Description */}
        <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-6">
          {product.summary}
        </p>

        {/* Key Capabilities / Highlights */}
        <div className="pt-4 pb-6 border-t border-[var(--color-glass-border)]">
          <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--color-text-muted)] mb-3">
            Key Capabilities
          </p>
          <ul className="space-y-2">
            {product.highlights.map((highlight, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs text-[var(--color-text-muted)] leading-relaxed"
              >
                <CheckCircle2
                  size={14}
                  className="text-[var(--color-primary)] shrink-0 mt-0.5"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-4 border-t border-[var(--color-glass-border)] flex flex-wrap items-center gap-3">
        <Link
          href={product.route}
          className="btn-primary !py-2 !px-4 text-xs flex items-center gap-2"
        >
          <span>Explore {product.name}</span>
          <ArrowRight size={13} />
        </Link>

        {product.externalUrl && (
          <a
            href={product.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline !py-2 !px-4 text-xs flex items-center gap-1.5"
          >
            <span>
              Visit{" "}
              {product.category === "software" && product.subdomain
                ? product.subdomain
                : "Live Site"}
            </span>
            <ExternalLink size={12} />
          </a>
        )}
      </div>
    </div>
  );
}
