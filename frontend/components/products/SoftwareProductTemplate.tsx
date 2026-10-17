import React from "react";
import Link from "next/link";
import Image from "next/image";
import { SoftwareProduct } from "@/types/product";
import Divider from "@/components/Divider";
import {
  ArrowLeft,
  Calendar,
  FileCheck,
  Package,
  CreditCard,
  Send,
  Wrench,
  Layers,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";

interface SoftwareProductTemplateProps {
  product: SoftwareProduct;
}

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Calendar,
  Send,
  FileCheck,
  CreditCard,
  Package,
  Wrench,
  Layers,
};

function renderCapabilityIcon(iconName?: string) {
  const IconComp = (iconName && ICON_MAP[iconName]) || Layers;
  return <IconComp size={18} />;
}

export default function SoftwareProductTemplate({
  product,
}: SoftwareProductTemplateProps) {
  return (
    <div
      id="product-detail-page"
      className="min-h-screen pt-28 sm:pt-32 md:pt-36 pb-20 relative bg-[var(--color-bg)] text-[var(--color-text)] transition-colors duration-300 overflow-hidden"
    >
      {/* Light page architectural grid */}
      <div className="product-page-grid" aria-hidden="true" />

      {/* Ambient Folio background glows */}
      <div
        className="product-ambient-glow bottom-1/3 -left-12 w-[440px] h-[340px] bg-[#684b9e]"
        aria-hidden="true"
      />

      {/* Back Navigation */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mb-8 sm:mb-10 relative z-10">
        <Link href="/products" className="product-back-link group">
          <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
          <span>Back to Products</span>
        </Link>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden mb-12 sm:mb-16 md:mb-20 z-10" aria-label="Product overview">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="max-w-4xl">
            {/* Product Brand Logo */}
            {product.logo && (
              <div className="mb-6 sm:mb-8">
                <div
                  data-cursor-hidden="true"
                  data-product-logo="true"
                  className="product-logo relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/10 dark:ring-white/15 bg-gradient-to-br from-white/10 to-transparent cursor-default"
                >
                  <Image
                    src={product.logo}
                    alt={`${product.name} logo`}
                    width={128}
                    height={128}
                    className="w-full h-full object-cover rounded-3xl pointer-events-none"
                    priority
                  />
                </div>
              </div>
            )}

            {/* Category, Status & Platform */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-6">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#009FA8] bg-[#009FA8]/10 px-3 py-1 rounded-full border border-[#009FA8]/25 font-bold">
                Field Service Management
              </span>
              <span className="text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider border bg-amber-500/10 text-amber-500 dark:text-amber-400 border-amber-500/25">
                {product.statusLabel || "Private Beta"}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--color-text-muted)] bg-[var(--color-surface)]/60 px-3 py-1 rounded-full border border-[var(--color-glass-border)]">
                Platform: {product.platform || "Web (browser-based, responsive)"}
              </span>
            </div>

            {/* Exactly one H1 in the form {name}: {category} */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[var(--color-text)] tracking-tight mb-6 leading-[1.1]">
              {product.name}: Field Service Management Software
            </h1>

            <p className="text-lg sm:text-2xl font-bold text-[var(--color-text)] mb-4 leading-snug">
              {product.tagline}
            </p>

            <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed mb-8 max-w-3xl">
              {product.description}
            </p>

            {/* Primary Outbound Call-to-Action */}
            {product.routingLinks && product.routingLinks.length > 0 && (
              <div className="flex flex-wrap items-center gap-4 mb-8">
                {product.routingLinks.map((link) => {
                  const isPrimary = Boolean(link.primary);
                  const isExternal = link.isExternal ?? link.url.startsWith("http");
                  return (
                    <a
                      key={link.url}
                      href={link.url}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className={isPrimary ? "btn-product-primary" : "btn-product-secondary"}
                    >
                      <span>{link.label}</span>
                      {isPrimary ? (
                        <ArrowUpRight size={14} />
                      ) : (
                        <ExternalLink size={13} />
                      )}
                    </a>
                  );
                })}
              </div>
            )}

            {/* Product Overview Notice */}
            <div className="product-callout-notice relative overflow-hidden text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed max-w-3xl">
              <div
                className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#009FA8] to-transparent opacity-85"
                aria-hidden="true"
              />
              <strong className="text-[var(--color-text)] font-bold">Product Overview: </strong>
              This page provides an architectural overview of {product.name} within the Aformix product portfolio. {product.name} is currently in private beta and under active development. Access is through a web browser at{" "}
              <a
                href={product.externalUrl || (product.subdomain ? `https://${product.subdomain}` : "#")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#009FA8] font-bold underline hover:text-[#009FA8]/80 inline-flex items-center gap-0.5"
              >
                {product.subdomain || product.name} <ArrowUpRight size={12} />
              </a>.
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <Divider />

      {/* Planned Capabilities Section */}
      <section className="py-8 sm:py-12 md:py-16 relative z-10" aria-labelledby="capabilities-heading">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="section-header-reveal flex flex-col items-center text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <span className="text-[#009FA8] font-black tracking-[0.35em] uppercase mb-3 inline-block text-xs sm:text-sm">
              Product Capabilities
            </span>
            <h2 id="capabilities-heading" className="heading-2 mb-4 text-2xl sm:text-3xl lg:text-4xl font-black text-[var(--color-text)] tracking-tight">
              Planned Capabilities
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed max-w-2xl">
              Most functionality is still under development. Listed capabilities are planned.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {product.capabilities.map((cap, idx) => (
              <div
                key={idx}
                className="card-premium group relative flex flex-col justify-between border border-[var(--color-glass-border)] shadow-xl hover:shadow-2xl p-6 sm:p-7 rounded-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden bg-[var(--color-surface)]/60"
              >
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#009FA8] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  aria-hidden="true"
                />
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#009FA8]/10 text-[#009FA8] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      {renderCapabilityIcon(cap.iconName)}
                    </div>
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-[#009FA8] dark:text-cyan-400 border border-[#009FA8]/25 font-bold uppercase tracking-wider">
                      Planned
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[var(--color-text)] group-hover:text-[#009FA8] transition-colors mb-2 tracking-tight">
                    {cap.name || cap.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <Divider />

      {/* Outbound Routing Gateway Card */}
      <section className="py-8 sm:py-12 md:py-16 relative z-10" aria-labelledby="gateway-heading">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="product-studio-plate relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div
              className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#009FA8] to-transparent opacity-90"
              aria-hidden="true"
            />
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#009FA8]">
                <span className="w-2 h-2 rounded-full bg-[#009FA8] animate-pulse" />
                <span>Dedicated Domain</span>
              </div>
              <h2 id="gateway-heading" className="text-2xl sm:text-3xl font-black text-[#F4F1EA] tracking-tight">
                {product.name} Private Beta
              </h2>
              <p className="text-xs sm:text-sm text-[#F4F1EA]/80 leading-relaxed">
                {product.name} is currently in private beta and under active development. Access is through a web browser on the dedicated domain.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0 pt-2 md:pt-0">
              {product.routingLinks &&
                product.routingLinks.map((link) => {
                  const isPrimary = Boolean(link.primary);
                  const isExternal = link.isExternal ?? link.url.startsWith("http");
                  return (
                    <a
                      key={link.url}
                      href={link.url}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className={
                        isPrimary
                          ? "btn-product-primary"
                          : "btn-product-secondary !border-white/25 !text-[#F4F1EA] hover:!border-white hover:!bg-white/10"
                      }
                    >
                      <span>{link.label}</span>
                      {isPrimary ? <ArrowUpRight size={14} /> : <ExternalLink size={13} />}
                    </a>
                  );
                })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
