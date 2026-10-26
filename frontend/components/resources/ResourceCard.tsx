import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, FileText, CheckCircle2 } from "lucide-react";
import type { Resource } from "@/types/resource";

interface ResourceCardProps {
  resource: Resource;
}

export default function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <article className="resource-paper-card group flex h-full flex-col font-outfit">
      {/* Cover Image Container */}
      <Link
        href={`/resources/${resource.slug}`}
        className="relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden block bg-slate-900"
      >
        <Image
          src={resource.coverImage}
          alt={resource.title}
          fill
          sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Gradient Overlay for Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        {/* Top Left Badges */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5 sm:left-4 sm:top-4 sm:gap-2 z-10" data-theme-preserve-white>
          <span className="resource-badge-teal">
            {resource.category}
          </span>

          <span className="px-2.5 py-0.5 rounded-md text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-slate-950/80 !text-white backdrop-blur-md border border-white/20">
            {resource.type}
          </span>
        </div>

        {/* Top Right Badges */}
        <div className="absolute right-3 top-3 flex flex-col items-end gap-1.5 sm:right-4 sm:top-4 z-10" data-theme-preserve-white>
          {resource.featured && (
            <span className="px-2.5 py-0.5 rounded-md text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider bg-amber-400 text-[#11134D] shadow-sm">
              ★ Featured
            </span>
          )}

          <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-white/20 !text-white backdrop-blur-md">
            PDF
          </span>
        </div>
      </Link>

      {/* Content Container */}
      <div className="flex flex-1 flex-col p-5 sm:p-6 justify-between">
        <div>
          {/* Metadata Row */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-text-muted)] mb-3 font-medium">
            <span className="inline-flex items-center gap-1">
              <FileText size={13} className="text-[#009FA8]" />
              {resource.pages} Pages
            </span>

            <span>•</span>

            <span className="inline-flex items-center gap-1">
              <Clock size={13} className="text-[#009FA8]" />
              {resource.readingTime} min read
            </span>

            <span>•</span>

            <span className="capitalize">{resource.level}</span>
          </div>

          {/* Title */}
          <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--color-text)] group-hover:text-[#009FA8] transition-colors line-clamp-2 leading-snug mb-3">
            <Link href={`/resources/${resource.slug}`}>
              {resource.title}
            </Link>
          </h3>

          {/* Description */}
          <p className="text-xs sm:text-sm text-[var(--color-text-muted)] line-clamp-3 leading-relaxed mb-6">
            {resource.description}
          </p>
        </div>

        {/* Card Action Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-[var(--color-border)] mt-auto">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#009FA8] uppercase tracking-wider">
            <CheckCircle2 size={14} />
            <span>Free Guide</span>
          </div>

          <Link
            href={`/resources/${resource.slug}`}
            className="btn-resource-compact"
          >
            <span>View Resource</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </article>
  );
}