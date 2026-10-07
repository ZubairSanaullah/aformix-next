"use client";

import ResourceCard from "@/components/resources/ResourceCard";
import Hero from "@/components/resources/Hero";
import { getAllResources } from "@/lib/resources";

export default function ResourcesClient() {
  const resources = getAllResources();

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-20 pt-28 sm:gap-10 sm:px-6 sm:pb-24 sm:pt-36 lg:px-8">
        <Hero
          eyebrow="Free resources"
          title="Free Resources"
          subtitle="Guides and prompt packs designed to help business owners and teams grow with practical systems."
        />

        <section
          id="all-resources"
          aria-labelledby="all-resources-heading"
        >
          <div className="mb-6 flex items-center justify-between">
            <h2
              id="all-resources-heading"
              className="text-xl sm:text-2xl font-bold text-[var(--color-text)]"
            >
              All Resources ({resources.length})
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {resources.map((resource) => (
              <ResourceCard
                key={resource.slug}
                resource={resource}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
