import type { Resource } from "@/types/resource";
import ResourceMiniCard from "@/components/resources/ResourceMiniCard";

interface RelatedResourcesProps {
  resources: Resource[];
}

export default function RelatedResources({ resources }: RelatedResourcesProps) {
  if (!resources.length) return null;

  return (
    <section className="mt-12 sm:mt-16 font-outfit">
      <div className="mb-6 sm:mb-8">
        <span className="font-mono text-xs font-bold tracking-widest uppercase text-[#009FA8] mb-1 inline-block">
          EXTENDED LIBRARY
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-text)] tracking-tight">
          Explore more resources
        </h2>
        <p className="text-xs sm:text-sm text-[var(--color-text-muted)] mt-1">
          Related guides, checklists, and prompt packs from our repository.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {resources.map((resource) => (
          <ResourceMiniCard
            key={resource.slug}
            resource={resource}
          />
        ))}
      </div>
    </section>
  );
}
