import Link from "next/link";
import { ArrowDown, ArrowRight, FileText, Sparkles, CheckCircle2 } from "lucide-react";

interface HeroProps {
  title?: string;
  subtitle?: string;
  eyebrow?: string;
}

export default function Hero({ title, subtitle, eyebrow }: HeroProps) {
  return (
    <section
      id="resources-hero"
      className="relative w-full overflow-hidden pt-4 pb-6 sm:pb-10 font-outfit"
      aria-label="Resources hero section"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* LEFT COLUMN: EDITORIAL COPY & CTAS */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          {/* Eyebrow Badge */}
          <div className="mb-4 sm:mb-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase bg-[#009FA8]/10 text-[#009FA8] border border-[#009FA8]/25">
              <span className="w-2 h-2 rounded-full bg-[#009FA8] animate-pulse" />
              {eyebrow || "FREE RESOURCES & BLUEPRINTS"}
            </span>
          </div>

          {/* Editorial Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight text-[var(--color-text)] leading-[1.08] mb-5">
            {title ? (
              title
            ) : (
              <>
                Actionable systems, guides, and digital product{" "}
                <span className="text-[#009FA8]">blueprints</span>.
              </>
            )}
          </h1>

          {/* Supporting Copy */}
          <p className="text-[var(--color-text-muted)] text-base sm:text-lg lg:text-xl max-w-xl leading-relaxed mb-8">
            {subtitle ||
              "Curated engineering frameworks, pre-flight checklists, and prompt packs created by Aformix to help founders and teams build and scale digital products."}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#all-resources"
              className="btn-resource-primary"
            >
              <span>Explore All Guides</span>
              <ArrowDown size={15} />
            </a>

            <Link
              href="/products"
              className="btn-resource-secondary"
            >
              <span>See Our Products</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {/* RIGHT COLUMN: SIGNATURE FOLIO NAVY STAGE PLATE */}
        <div className="lg:col-span-5">
          <div className="resource-stage-plate">
            {/* Architectural Grid Overlay */}
            <div className="resource-stage-grid" aria-hidden="true" />

            {/* Glowing Accent Top Line */}
            <div
              className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#009FA8] to-transparent opacity-90"
              aria-hidden="true"
            />

            {/* Stage Header */}
            <div className="resource-stage-header">
              <span className="text-[11px] tracking-wider text-[#A5A8C7]">
                FIG.01 // REPOSITORY ARCHIVE
              </span>
              <span className="resource-stage-badge">
                <Sparkles size={11} />
                OPEN ACCESS
              </span>
            </div>

            {/* Plate Content */}
            <div className="p-5 sm:p-6 relative z-10 flex flex-col gap-4">
              {/* Spotlight Lead Paper Card */}
              <div className="rounded-xl bg-[#F4F1EA] text-[#11134D] p-5 shadow-lg border border-white/20 transition-transform duration-200 hover:-translate-y-0.5">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="resource-badge-teal">
                    SPOTLIGHT GUIDE
                  </span>
                  <span className="text-[11px] font-mono font-bold text-[#535978]">
                    PDF // 26 PAGES
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-extrabold text-[#11134D] leading-snug mb-2">
                  30 AI Prompts Every Business Owner Should Save
                </h3>

                <p className="text-xs text-[#535978] leading-relaxed mb-4 line-clamp-2">
                  Copy-and-paste prompts built around a five-part formula for marketing, sales, operations, and strategy.
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-[#11134D]/10">
                  <span className="text-[11px] font-bold text-[#009FA8] uppercase tracking-wider">
                    Instant Download
                  </span>
                  <Link
                    href="/resources/30-ai-prompts-business-owners"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#11134D] hover:text-[#009FA8] transition-colors"
                  >
                    <span>View Guide</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>

              {/* Quick Spec Metrics Grid */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#009FA8]/15 flex items-center justify-center text-[#009FA8] shrink-0">
                    <FileText size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-[#F4F1EA]">Curated PDFs</p>
                    <p className="text-[10px] text-[#A5A8C7]">Ready to apply</p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#009FA8]/15 flex items-center justify-center text-[#009FA8] shrink-0">
                    <CheckCircle2 size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-[#F4F1EA]">100% Free</p>
                    <p className="text-[10px] text-[#A5A8C7]">No paywalls</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
