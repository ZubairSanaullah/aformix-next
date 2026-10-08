"use client";

import React, { useState, useMemo } from "react";
import { Search, Sparkles, Filter } from "lucide-react";
import ResourceCard from "@/components/resources/ResourceCard";
import Hero from "@/components/resources/Hero";
import { getAllResources } from "@/lib/resources";

export default function ResourcesClient() {
  const allResources = useMemo(() => getAllResources(), []);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Get unique categories present in actual resources
  const categories = useMemo(() => {
    const cats = new Set<string>();
    cats.add("All");
    allResources.forEach((res) => {
      if (res.category) cats.add(res.category);
    });
    return Array.from(cats);
  }, [allResources]);

  // Filtered resources
  const filteredResources = useMemo(() => {
    return allResources.filter((resource) => {
      const matchesCategory =
        selectedCategory === "All" || resource.category === selectedCategory;
      const matchesQuery =
        !searchQuery.trim() ||
        resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.keywords.some((kw) =>
          kw.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesCategory && matchesQuery;
    });
  }, [allResources, selectedCategory, searchQuery]);

  return (
    <div
      id="resources-page"
      className="relative min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] overflow-hidden font-outfit"
    >
      {/* Light page architectural grid */}
      <div className="resources-page-grid" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-10 px-4 pb-24 pt-28 sm:gap-12 sm:px-6 sm:pb-32 sm:pt-36 lg:px-8">
        {/* FOLIO HERO SECTION */}
        <Hero />

        {/* ALL RESOURCES CATALOG SECTION */}
        <section
          id="all-resources"
          className="relative pt-6"
          aria-labelledby="all-resources-heading"
        >
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-6 border-b border-[var(--color-border)]">
            <div>
              <span className="font-mono text-xs font-bold tracking-widest uppercase text-[#009FA8] mb-2 inline-block">
                CURATED BLUEPRINTS
              </span>
              <h2
                id="all-resources-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[var(--color-text)] tracking-tight"
              >
                All Resources{" "}
                <span className="text-sm font-mono font-normal text-[var(--color-text-muted)] ml-2">
                  ({filteredResources.length})
                </span>
              </h2>
            </div>

            {/* Search Input Bar */}
            <div className="relative w-full md:w-72">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
              />
              <input
                type="text"
                placeholder="Search resources..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[#009FA8] focus:ring-1 focus:ring-[#009FA8] transition-all"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider mr-2 shrink-0">
              <Filter size={13} />
              Filter:
            </span>

            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`resource-category-pill shrink-0 ${
                  selectedCategory === category ? "active" : ""
                }`}
              >
                <span>{category}</span>
                {category !== "All" && (
                  <span className="text-[10px] opacity-75">
                    (
                    {
                      allResources.filter((r) => r.category === category)
                        .length
                    }
                    )
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Resources Grid */}
          {filteredResources.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2 items-stretch">
              {filteredResources.map((resource) => (
                <ResourceCard
                  key={resource.slug}
                  resource={resource}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/60">
              <Sparkles className="mx-auto h-8 w-8 text-[#009FA8] mb-3 opacity-80" />
              <h3 className="text-lg font-bold text-[var(--color-text)] mb-2">
                No matching resources found
              </h3>
              <p className="text-sm text-[var(--color-text-muted)] max-w-md mx-auto mb-6">
                We couldn&apos;t find any resources matching your search. Try resetting your search or filter criteria.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="btn-resource-primary text-xs"
              >
                <span>Reset Filters</span>
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
