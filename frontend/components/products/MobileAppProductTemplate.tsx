import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MobileAppProduct } from "@/types/product";
import Divider from "@/components/Divider";
import {
  CheckCircle2,
  ArrowLeft,
  Bell,
  Home,
  Users,
  Calendar,
} from "lucide-react";

interface MobileAppProductTemplateProps {
  product: MobileAppProduct;
}

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  CheckCircle2,
  Users,
  Calendar,
};

function renderCapabilityIcon(iconName?: string) {
  const IconComp = (iconName && ICON_MAP[iconName]) || CheckCircle2;
  return <IconComp size={18} />;
}

export default function MobileAppProductTemplate({
  product,
}: MobileAppProductTemplateProps) {
  return (
    <div
      id="product-detail-page"
      className="min-h-screen pt-28 sm:pt-32 md:pt-36 pb-20 relative bg-[var(--color-bg)] text-[var(--color-text)] transition-colors duration-300 overflow-hidden"
    >
      {/* Light page architectural grid */}
      <div className="product-page-grid" aria-hidden="true" />

      {/* Ambient Folio background glows */}
      <div
        className="product-ambient-glow bottom-1/4 -right-12 w-[440px] h-[340px] bg-[#684b9e]"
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Product Info */}
            <div className="lg:col-span-7">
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

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-6">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#009FA8] bg-[#009FA8]/10 px-3 py-1 rounded-full border border-[#009FA8]/25 font-bold">
                  Family Organizer
                </span>
                <span className="text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider border bg-cyan-500/10 text-[#009FA8] dark:text-cyan-400 border-[#009FA8]/25">
                  {product.statusLabel || "In Development"}
                </span>
              </div>

              {/* Single H1 in the form {name}: {category} */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[var(--color-text)] tracking-tight mb-6 leading-[1.1]">
                {product.name}: Family Organizer App
              </h1>

              <p className="text-lg sm:text-2xl font-bold text-[var(--color-text)] mb-4 leading-snug">
                {product.tagline}
              </p>

              <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed mb-8 max-w-2xl">
                {product.description}
              </p>

              {/* Target Platforms */}
              <div className="flex items-center gap-4 py-4 border-y border-[var(--color-glass-border)] mb-8">
                <span className="text-xs font-mono uppercase tracking-wider text-[var(--color-text-muted)] font-bold">
                  Target Platform:
                </span>
                <div className="flex items-center gap-2">
                  {product.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="px-3 py-1 text-xs rounded-lg glass-effect border border-[#009FA8]/30 bg-[#009FA8]/10 font-mono font-bold text-[#009FA8] dark:text-cyan-400"
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              </div>

              {/* Development status note */}
              <div className="product-callout-notice relative overflow-hidden text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed max-w-xl">
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#009FA8] to-transparent opacity-85"
                  aria-hidden="true"
                />
                <strong className="text-[var(--color-text)] font-bold">Development Status: </strong>
                NYMBO is currently in development for Android. Features listed below represent planned capabilities for household organization.
              </div>
            </div>

            {/* Right Column: Device Frame Mockup */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="product-phone-frame">
                {/* Phone Speaker Notch */}
                <div className="w-24 h-4 bg-black/40 rounded-full mx-auto mb-4 shrink-0" />

                {/* Mock UI Content */}
                <div className="flex-1 flex flex-col justify-between py-2">
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
                      <div className="flex items-center gap-2">
                        {product.logo ? (
                          <div className="w-5 h-5 rounded-md overflow-hidden shrink-0 ring-1 ring-white/20">
                            <Image
                              src={product.logo}
                              alt="NYMBO icon"
                              width={20}
                              height={20}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : (
                          <Home size={16} className="text-[#009FA8]" />
                        )}
                        <span className="text-xs font-bold text-[#F4F1EA]">
                          Household Hub
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#009FA8]/20 text-[#009FA8] border border-[#009FA8]/30 font-bold uppercase tracking-wider">
                          Illustrative concept
                        </span>
                        <Bell size={14} className="text-[#F4F1EA]/60" />
                      </div>
                    </div>

                    {/* Domestic Commitments Mockup List */}
                    <div className="space-y-2.5">
                      <div className="p-3 rounded-xl bg-[#0B0C38]/90 border border-white/10 shadow-sm">
                        <div className="flex items-center justify-between text-[11px] font-bold text-[#F4F1EA] mb-1">
                          <span>Take out recycling</span>
                          <span className="text-emerald-400 text-[10px] font-mono uppercase">Weekly</span>
                        </div>
                        <p className="text-[10px] text-[#F4F1EA]/70">
                          Scheduled for tomorrow • Shared with Household
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-[#0B0C38]/90 border border-white/10 shadow-sm">
                        <div className="flex items-center justify-between text-[11px] font-bold text-[#F4F1EA] mb-1">
                          <span>Weekly grocery list</span>
                          <span className="text-[#009FA8] text-[10px] font-mono uppercase">Weekly</span>
                        </div>
                        <p className="text-[10px] text-[#F4F1EA]/70">
                          Items updated by household members
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-[#0B0C38]/90 border border-white/10 shadow-sm">
                        <div className="flex items-center justify-between text-[11px] font-bold text-[#F4F1EA] mb-1">
                          <span>HVAC Filter Replacement</span>
                          <span className="text-purple-300 text-[10px] font-mono uppercase">Quarterly</span>
                        </div>
                        <p className="text-[10px] text-[#F4F1EA]/70">
                          Scheduled for weekend maintenance
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* App Status indicator inside phone */}
                  <div className="p-2.5 rounded-xl bg-[#009FA8]/15 border border-[#009FA8]/30 text-center mt-4">
                    <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-[#009FA8]">
                      {product.name} • In development
                    </span>
                  </div>
                </div>

                {/* Phone Home Bar */}
                <div className="w-28 h-1 bg-white/20 rounded-full mx-auto mt-3 shrink-0" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <Divider />

      {/* Key Highlights Section */}
      {product.highlights && product.highlights.length > 0 && (
        <>
          <section className="py-8 sm:py-12 md:py-16 relative z-10" aria-labelledby="highlights-heading">
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
              <div className="section-header-reveal max-w-3xl mb-10 sm:mb-12">
                <span className="text-[#009FA8] font-black tracking-[0.35em] uppercase mb-3 inline-block text-xs sm:text-sm">
                  Product Overview
                </span>
                <h2 id="highlights-heading" className="heading-2 mb-4 text-2xl sm:text-3xl lg:text-4xl font-black text-[var(--color-text)] tracking-tight">
                  Key Highlights
                </h2>
                <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
                  {product.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                {product.highlights.map((highlight, idx) => (
                  <div
                    key={idx}
                    className="card-premium group relative flex items-start gap-4 p-6 sm:p-7 rounded-2xl border border-[var(--color-glass-border)] bg-[var(--color-surface)]/60 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                  >
                    <div
                      className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#009FA8] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      aria-hidden="true"
                    />
                    <div className="w-11 h-11 rounded-xl bg-[#009FA8]/10 text-[#009FA8] flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                      <CheckCircle2 size={20} />
                    </div>
                    <div>
                      <p className="text-sm sm:text-base font-bold text-[var(--color-text)] leading-relaxed">
                        {highlight}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Divider */}
          <Divider />
        </>
      )}

      {/* Planned Capabilities */}
      <section className="py-8 sm:py-12 md:py-16 relative z-10" aria-labelledby="capabilities-heading">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="section-header-reveal max-w-3xl mb-10 sm:mb-12">
            <span className="text-[#009FA8] font-black tracking-[0.35em] uppercase mb-3 inline-block text-xs sm:text-sm">
              Capabilities Architecture
            </span>
            <h2 id="capabilities-heading" className="heading-2 mb-4 text-2xl sm:text-3xl lg:text-4xl font-black text-[var(--color-text)] tracking-tight">
              Planned Capabilities
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
              Planned capabilities for household coordination and commitment management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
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
    </div>
  );
}
