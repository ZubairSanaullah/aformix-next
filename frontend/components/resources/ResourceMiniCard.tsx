import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Resource } from "@/types/resource";

interface ResourceMiniCardProps {
  resource: Resource;
}

export default function ResourceMiniCard({
  resource,
}: ResourceMiniCardProps) {
  return (
    <Link
      href={`/resources/${resource.slug}`}
      className="resource-paper-card group flex flex-col justify-between font-outfit"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
        <Image
          src={resource.coverImage}
          alt={resource.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute top-2.5 left-2.5">
          <span className="resource-badge-teal">
            {resource.category}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5 justify-between">
        <div>
          <h4 className="text-base sm:text-lg font-extrabold text-[var(--color-text)] group-hover:text-[#009FA8] transition-colors line-clamp-2 leading-snug mb-2">
            {resource.title}
          </h4>

          <p className="line-clamp-2 text-xs text-[var(--color-text-muted)] leading-relaxed mb-4">
            {resource.description}
          </p>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-[var(--color-border)]">
          <span className="text-[11px] font-bold text-[#009FA8] uppercase tracking-wider">
            {resource.pages} Pages • PDF
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--color-text)] group-hover:text-[#009FA8] transition-colors">
            <span>Read</span>
            <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}