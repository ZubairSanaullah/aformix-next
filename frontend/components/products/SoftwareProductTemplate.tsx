import React from "react";
import Link from "next/link";
import { SoftwareProduct } from "@/types/product";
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
    <div className="min-h-screen pt-28 pb-20 md:pt-36 md:pb-28">
      {/* Back Navigation */}
      <div className="max-w-7xl mx-auto px-6 mb-8">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Products</span>
        </Link>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden mb-16 md:mb-24">
        {/* Background glow */}
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[350px] bg-emerald-500/10 rounded-full blur-[130px] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl">
            {/* Category, Status & Platform */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--color-primary)] bg-[var(--color-primary)]/10 px-3 py-1 rounded-full border border-[var(--color-primary)]/20">
                Field Service Management
              </span>
              <span className="text-xs font-medium px-3 py-1 rounded-full border bg-amber-500/10 text-amber-400 border-amber-500/20">
                {product.statusLabel || "Private Beta"}
              </span>
              <span className="text-xs font-mono text-[var(--color-text-muted)]">
                Platform: {product.platform || "Web (browser-based, responsive)"}
              </span>
            </div>

            {/* Exactly one H1 in the form {name}: {category} */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[var(--color-text)] tracking-tight mb-6">
              {product.name}: Field Service Management Software
            </h1>

            <p className="text-lg sm:text-2xl font-semibold text-[var(--color-text)] mb-4 leading-snug">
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
                      className={
                        isPrimary
                          ? "btn-primary flex items-center gap-2 text-sm !py-3 !px-6"
                          : "btn-outline flex items-center gap-2 text-sm !py-3 !px-6"
                      }
                    >
                      <span>{link.label}</span>
                      {isPrimary ? (
                        <ArrowUpRight size={16} />
                      ) : (
                        <ExternalLink size={14} />
                      )}
                    </a>
                  );
                })}
              </div>
            )}

            {/* Product Overview Notice */}
            <div className="p-4 rounded-xl glass-effect border border-[var(--color-glass-border)] bg-[var(--color-surface)]/30 text-xs text-[var(--color-text-muted)] leading-relaxed">
              <strong className="text-[var(--color-text)] font-semibold">Product Overview: </strong>
              This page provides an architectural overview of {product.name} within the Aformix product portfolio. {product.name} is currently in private beta and under active development. Access is through a web browser at{" "}
              <a
                href={product.externalUrl || (product.subdomain ? `https://${product.subdomain}` : "#")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-primary)] underline hover:text-[var(--color-primary)]/80 inline-flex items-center gap-0.5"
              >
                {product.subdomain || product.name} <ArrowUpRight size={11} />
              </a>.
            </div>
          </div>
        </div>
      </section>

      {/* Planned Capabilities Section */}
      <section className="py-16 border-t border-[var(--color-glass-border)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono uppercase tracking-wider text-[var(--color-primary)]">
              Product Capabilities
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-text)] mt-2 mb-3">
              Planned Capabilities
            </h2>
            <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
              Most functionality is still under development. Listed capabilities are planned.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {product.capabilities.map((cap, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl glass-effect border border-[var(--color-glass-border)] bg-[var(--color-surface)]/40 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center shrink-0">
                      {renderCapabilityIcon(cap.iconName)}
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-semibold uppercase tracking-wider">
                      Planned
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[var(--color-text)] mb-2">
                    {cap.name || cap.title}
                  </h3>
                  <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Outbound Routing Gateway Card */}
      <section className="py-16 border-t border-[var(--color-glass-border)] bg-[var(--color-surface)]/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mx-auto p-8 sm:p-12 rounded-3xl glass-effect border border-[var(--color-primary)]/30 relative overflow-hidden text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-8">
            <div className="max-w-xl">
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--color-primary)]">
                Dedicated Domain
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-text)] mt-2 mb-3">
                {product.name} Private Beta
              </h2>
              <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                {product.name} is currently in private beta and under active development. Access is through a web browser on the dedicated domain.
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-row items-center gap-3 shrink-0">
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
                      className={`${
                        isPrimary ? "btn-primary" : "btn-outline"
                      } flex items-center gap-2 text-xs !py-3 !px-6`}
                    >
                      <span>{link.label}</span>
                      {isPrimary ? <ArrowUpRight size={14} /> : <ExternalLink size={14} />}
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
