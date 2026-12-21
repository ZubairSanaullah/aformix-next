import DownloadButton from "@/components/resources/DownloadButton";
import ShareButtons from "@/components/resources/ShareButtons";
import type { Resource } from "@/types/resource";
import { Sparkles } from "lucide-react";

interface StickySidebarProps {
  resource: Resource;
  url: string;
}

export default function StickySidebar({ resource, url }: StickySidebarProps) {
  return (
    <aside className="sticky top-28 font-outfit">
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-[var(--color-border)]">
          <span className="font-mono text-[10px] font-bold tracking-widest uppercase text-[#009FA8]">
            DIRECT ASSET
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#009FA8] bg-[#009FA8]/10 px-2 py-0.5 rounded">
            <Sparkles size={10} />
            FREE
          </span>
        </div>

        <h3 className="text-lg font-extrabold text-[var(--color-text)] mb-1">
          Get this release
        </h3>
        <p className="text-xs text-[var(--color-text-muted)] mb-5">
          Instant download. Free for personal or company use.
        </p>

        <div className="flex flex-col gap-5">
          <DownloadButton resource={resource} placement="sidebar" label="Download Free PDF" />

          {/* Quick Specifications */}
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]/60 p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[var(--color-text-muted)]">Format</span>
              <span className="font-bold text-[var(--color-text)] uppercase font-mono">PDF</span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-[var(--color-text-muted)]">Length</span>
              <span className="font-bold text-[var(--color-text)]">{resource.pages} Pages</span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-[var(--color-text-muted)]">Category</span>
              <span className="font-bold text-[#009FA8]">{resource.category}</span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-[var(--color-text-muted)]">File Size</span>
              <span className="font-bold text-[var(--color-text)]">{resource.fileSize}</span>
            </div>

            <div className="flex items-center justify-between text-xs pt-1 border-t border-[var(--color-border)]">
              <span className="text-[var(--color-text-muted)]">Last Updated</span>
              <span className="font-semibold text-[var(--color-text)]">{resource.updatedAt}</span>
            </div>
          </div>

          <div>
            <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[var(--color-text)]">
              Share Resource
            </p>
            <ShareButtons title={resource.title} url={url} />
          </div>
        </div>
      </div>
    </aside>
  );
}
