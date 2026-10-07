import React from "react";
import Link from "next/link";
import { MobileAppProduct } from "@/types/product";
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
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[300px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Product Info */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="text-xs font-mono uppercase tracking-wider text-[var(--color-primary)] bg-[var(--color-primary)]/10 px-3 py-1 rounded-full border border-[var(--color-primary)]/20">
                  Family Organizer
                </span>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {product.statusLabel || "In Development"}
                </span>
              </div>

              {/* Single H1 in the form {name}: {category} */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[var(--color-text)] tracking-tight mb-6">
                {product.name}: Family Organizer App
              </h1>

              <p className="text-lg sm:text-xl font-medium text-[var(--color-text)] mb-4 leading-relaxed">
                {product.tagline}
              </p>

              <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed mb-8 max-w-2xl">
                {product.description}
              </p>

              {/* Target Platforms */}
              <div className="flex items-center gap-4 py-4 border-y border-[var(--color-glass-border)] mb-8">
                <span className="text-xs font-mono uppercase tracking-wider text-[var(--color-text-muted)]">
                  Target Platform:
                </span>
                <div className="flex items-center gap-2">
                  {product.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="px-3 py-1 text-xs rounded-lg glass-effect border border-[var(--color-glass-border)] font-semibold text-[var(--color-text)]"
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              </div>

              {/* Development status note */}
              <div className="p-4 rounded-xl glass-effect border border-[var(--color-glass-border)] bg-[var(--color-surface)]/30 text-xs text-[var(--color-text-muted)] leading-relaxed max-w-xl">
                <strong className="text-[var(--color-text)] font-semibold">Development Status: </strong>
                NYMBO is currently in development for Android. Features listed below represent planned capabilities for household organization.
              </div>
            </div>

            {/* Right Column: Device Frame Mockup Placeholder */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[320px] aspect-[9/19] rounded-[44px] border-4 border-[var(--color-glass-border)] bg-[var(--color-surface-elevated)] p-4 shadow-2xl overflow-hidden flex flex-col justify-between">
                {/* Phone Speaker Notch */}
                <div className="w-24 h-4 bg-slate-800 rounded-full mx-auto mb-4 shrink-0" />

                {/* Mock UI Content */}
                <div className="flex-1 flex flex-col justify-between py-2">
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between pb-3 border-b border-[var(--color-glass-border)] mb-4">
                      <div className="flex items-center gap-2">
                        <Home size={16} className="text-[var(--color-primary)]" />
                        <span className="text-xs font-bold text-[var(--color-text)]">
                          Household Hub
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                          Illustrative concept
                        </span>
                        <Bell size={14} className="text-[var(--color-text-muted)]" />
                      </div>
                    </div>

                    {/* Domestic Commitments Mockup List (Neutral domestic items, no dollar amounts, no finance/insurance/utility) */}
                    <div className="space-y-2.5">
                      <div className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-glass-border)]">
                        <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--color-text)] mb-1">
                          <span>Take out recycling</span>
                          <span className="text-emerald-400 text-[10px]">Weekly</span>
                        </div>
                        <p className="text-[10px] text-[var(--color-text-muted)]">
                          Scheduled for tomorrow • Shared with Household
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-glass-border)]">
                        <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--color-text)] mb-1">
                          <span>Weekly grocery list</span>
                          <span className="text-cyan-400 text-[10px]">Weekly</span>
                        </div>
                        <p className="text-[10px] text-[var(--color-text-muted)]">
                          Items updated by household members
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-glass-border)]">
                        <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--color-text)] mb-1">
                          <span>HVAC Filter Replacement</span>
                          <span className="text-purple-400 text-[10px]">Quarterly</span>
                        </div>
                        <p className="text-[10px] text-[var(--color-text-muted)]">
                          Scheduled for weekend maintenance
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* App Status indicator inside phone */}
                  <div className="p-2 rounded-lg bg-[var(--color-primary)]/10 text-center">
                    <span className="text-[10px] font-mono text-[var(--color-primary)]">
                      {product.name} • In development
                    </span>
                  </div>
                </div>

                {/* Phone Home Bar */}
                <div className="w-28 h-1 bg-slate-700 rounded-full mx-auto mt-3 shrink-0" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights Section */}
      {product.highlights && product.highlights.length > 0 && (
        <section className="py-16 border-t border-[var(--color-glass-border)] bg-[var(--color-surface)]/20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--color-primary)]">
                Product Overview
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-text)] mt-2 mb-4">
                Key Highlights
              </h2>
              <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
                {product.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {product.highlights.map((highlight, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl glass-effect border border-[var(--color-glass-border)] flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-text)] leading-relaxed">
                      {highlight}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Planned Capabilities */}
      <section className="py-16 border-t border-[var(--color-glass-border)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-text)] mb-4">
              Planned Capabilities
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
              Planned capabilities for household coordination and commitment management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {product.capabilities.map((cap, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl glass-effect border border-[var(--color-glass-border)] bg-[var(--color-surface)]/40 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2 text-[var(--color-primary)]">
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
    </div>
  );
}
