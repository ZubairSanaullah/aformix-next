import React from "react";
import Image from "next/image";
import { NYMBO_BETA_CONTENT } from "@/constants/nymboBetaContent";
import { DoodleUnderline } from "./BetaDoodles";

export default function BetaHero() {
  const { hero } = NYMBO_BETA_CONTENT;

  return (
    <section aria-labelledby="beta-hero-heading" className="w-full py-8 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Elia Artwork Column — Left on Desktop (col-span-5), Top on Mobile */}
          <div className="flex justify-center lg:col-span-5">
            <div
              className="relative w-full max-w-[280px] sm:max-w-[360px] lg:max-w-[480px] mx-auto overflow-hidden rounded-3xl border border-[var(--nymbo-border-light)] shadow-md"
              style={{
                backgroundColor: "#F8EAD9",
                aspectRatio: "561 / 701",
              }}
            >
              <Image
                src={hero.eliaImage.src}
                alt={hero.eliaImage.alt}
                width={hero.eliaImage.width}
                height={hero.eliaImage.height}
                priority
                sizes="(max-width: 640px) 280px, (max-width: 1024px) 360px, 480px"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Copy Column — Right on Desktop (col-span-7), Second on Mobile */}
          <div className="flex flex-col items-start text-left lg:col-span-7">
            {/* Eyebrow badge */}
            <span
              className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--nymbo-forest)]"
              aria-label="Release scope"
            >
              {hero.eyebrow}
            </span>

            {/* Exactly One <h1> with text-balance */}
            <h1
              id="beta-hero-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--nymbo-dark)] sm:text-4xl lg:text-5xl text-balance"
            >
              {hero.headline}
            </h1>

            {/* Tagline Paragraph (Terracotta >=20px bold / >=24px regular) */}
            <p className="mt-2 mb-2 text-xl font-bold tracking-tight text-[var(--nymbo-copper)] sm:text-2xl lg:text-2xl">
              <span className="relative inline-block">
                {hero.tagline}
                <DoodleUnderline className="pointer-events-none absolute -bottom-2 left-0 h-[10px] w-full text-[var(--nymbo-copper)] opacity-90 select-none" />
              </span>
            </p>

            {/* Intro Copy */}
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--nymbo-dark)]/85 sm:text-lg">
              {hero.intro}
            </p>

            {/* Call to Actions */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 w-full sm:w-auto">
              <a
                href={hero.primaryCta.href}
                data-cta="apply-hero"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[var(--nymbo-plum)] px-7 py-3 text-sm sm:text-base font-semibold text-[var(--nymbo-ivory)] shadow-sm hover:opacity-95 transition-opacity motion-safe:transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nymbo-forest)] focus-visible:ring-offset-2"
              >
                {hero.primaryCta.text}
              </a>

              <a
                href={hero.secondaryLink.href}
                data-cta="selection-link"
                className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[var(--nymbo-forest)] underline underline-offset-4 hover:text-[var(--nymbo-dark)] transition-colors motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nymbo-forest)] rounded-md px-1"
              >
                {hero.secondaryLink.text}
              </a>
            </div>

            {/* Trust Line */}
            <p className="mt-6 font-mono text-xs text-[var(--nymbo-dark)]/70 leading-normal">
              {hero.trustLine}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
