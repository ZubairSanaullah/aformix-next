import React from "react";
import Image from "next/image";
import { NYMBO_BETA_CONTENT } from "@/constants/nymboBetaContent";
import { DoodleSprig } from "./BetaDoodles";

export default function BetaCapabilities() {
  const { capabilities } = NYMBO_BETA_CONTENT;

  return (
    <section
      id={capabilities.sectionId}
      aria-labelledby="capabilities-heading"
      className="w-full py-12 sm:py-16 lg:py-20 border-t border-[var(--nymbo-border-light)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative">
        <DoodleSprig className="pointer-events-none absolute right-0 top-0 hidden h-[100px] w-[57px] text-[var(--nymbo-forest)] opacity-80 select-none lg:block" />

        {/* Section Heading with text-balance */}
        <div className="max-w-2xl pr-20 lg:pr-24">
          <h2
            id="capabilities-heading"
            className="text-2xl font-bold tracking-tight text-[var(--nymbo-dark)] sm:text-3xl lg:text-4xl text-balance"
          >
            {capabilities.heading}
          </h2>
        </div>

        {/* 6 Capabilities Cards Grid */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {capabilities.items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-start rounded-2xl border border-[var(--nymbo-border-light)] bg-white/70 p-6 shadow-sm transition-colors motion-safe:transition-colors hover:border-[var(--nymbo-plum)]/30 hover:bg-white/90"
            >
              {/* 56px Icon Container */}
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--nymbo-ivory)] border border-[var(--nymbo-border-light)] p-2.5 shrink-0">
                <Image
                  src={item.iconSrc}
                  alt=""
                  width={128}
                  height={128}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Card Title (<h3>) */}
              <h3 className="mt-4 text-lg font-bold tracking-tight text-[var(--nymbo-dark)]">
                {item.title}
              </h3>

              {/* Short Line (14px minimum, 75% near-black) */}
              <p className="mt-2 text-sm leading-relaxed text-[var(--nymbo-dark)]/75">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
