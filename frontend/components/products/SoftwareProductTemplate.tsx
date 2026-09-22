import React from "react";
import Link from "next/link";
import { SoftwareProduct } from "@/types/product";
import {
  Layers,
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  Calendar,
  FileCheck,
  Package,
  CreditCard,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

interface SoftwareProductTemplateProps {
  product: SoftwareProduct;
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
            {/* Category & Status */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--color-primary)] bg-[var(--color-primary)]/10 px-3 py-1 rounded-full border border-[var(--color-primary)]/20">
                Software Platform
              </span>
              <span
                className={`text-xs font-medium px-3 py-1 rounded-full border ${
                  product.status === "in-development" ||
                  product.statusLabel?.toLowerCase().includes("dev")
                    ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/20"
                    : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                }`}
              >
                {product.statusLabel || product.status}
              </span>
              {product.subdomain && (
                <span className="text-xs font-mono text-[var(--color-text-muted)]">
                  {product.subdomain}
                </span>
              )}
            </div>

            {/* Title & Tagline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[var(--color-text)] tracking-tight mb-6">
              {product.name}
            </h1>

            <p className="text-lg sm:text-2xl font-semibold text-[var(--color-text)] mb-4 leading-snug">
              {product.tagline}
            </p>

            <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed mb-8 max-w-3xl">
              {product.description}
            </p>

            {/* Outbound Routing Call-to-Actions */}
            {product.routingLinks && product.routingLinks.length > 0 && (
              <div className="flex flex-wrap items-center gap-4 mb-8">
                {[...product.routingLinks]
                  .sort((a, b) => (b.primary ? 1 : 0) - (a.primary ? 1 : 0))
                  .map((link) => {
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

            {/* Portfolio Summary Notice */}
            <div className="p-4 rounded-xl glass-effect border border-[var(--color-glass-border)] bg-[var(--color-surface)]/30 text-xs text-[var(--color-text-muted)] leading-relaxed">
              <strong className="text-[var(--color-text)] font-semibold">Portfolio Discovery Representation: </strong>
              This page provides an architectural overview of {product.name} within the Aformix product portfolio. For complete documentation, interactive live demos, feature catalogs, and enterprise onboarding, visit the dedicated platform at{" "}
              <a
                href={product.externalUrl || (product.subdomain ? `https://${product.subdomain}` : "#")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-primary)] underline hover:text-[var(--color-primary)]/80 inline-flex items-center gap-0.5"
              >
                {product.subdomain || "the dedicated platform"} <ArrowUpRight size={11} />
              </a>.
            </div>
          </div>
        </div>
      </section>

      {/* Operational Lifecycle Section (The 4 deterministic operational gates) */}
      {product.lifecycleStages && product.lifecycleStages.length > 0 && (
        <section className="py-16 border-t border-[var(--color-glass-border)] bg-[var(--color-surface)]/20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--color-primary)]">
                End-to-End Operational Lifecycle
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-text)] mt-2 mb-3">
                Four Deterministic Operational Gates
              </h2>
              <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                A single service call flows through four validated operational gates. Every state transition is recorded in immutable audit logs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {product.lifecycleStages.map((stage) => (
                <div
                  key={stage.step}
                  className="p-6 rounded-2xl glass-effect border border-[var(--color-glass-border)] bg-[var(--color-surface)]/50 relative overflow-hidden flex flex-col justify-between"
                >
                  <div className="text-xs font-mono font-bold text-[var(--color-primary)] mb-3">
                    GATE {stage.step}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[var(--color-text)] mb-2">
                      {stage.title}
                    </h3>
                    <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Key Architectural Capabilities */}
      <section className="py-16 border-t border-[var(--color-glass-border)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono uppercase tracking-wider text-[var(--color-primary)]">
              Platform Architecture
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-text)] mt-2 mb-3">
              Engineered Capabilities
            </h2>
            <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
              Built from the ground up with strict state machines, territory isolation, and real-time inventory visibility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {product.capabilities.map((cap, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl glass-effect border border-[var(--color-glass-border)] bg-[var(--color-surface)]/40"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center shrink-0">
                    {idx === 0 && <Calendar size={18} />}
                    {idx === 1 && <FileCheck size={18} />}
                    {idx === 2 && <Package size={18} />}
                    {idx === 3 && <CreditCard size={18} />}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[var(--color-text)]">
                      {cap.title}
                    </h3>
                    <p className="text-xs text-[var(--color-text-muted)] leading-relaxed mt-1">
                      {cap.description}
                    </p>
                  </div>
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
                Dedicated Platform Experience
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-text)] mt-2 mb-3">
                Experience the Live {product.name} Platform
              </h2>
              <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                Explore the full feature suite, technician mobile views, interactive dispatch demos, and pricing models directly on the dedicated {product.name} domain.
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-row items-center gap-3 shrink-0">
              {product.routingLinks &&
                [...product.routingLinks]
                  .sort((a, b) => (b.primary ? 1 : 0) - (a.primary ? 1 : 0))
                  .map((link) => {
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
