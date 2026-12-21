"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Eye, FileText } from "lucide-react";
import type { Resource } from "@/types/resource";
import { trackDownload } from "./trackDownload";

interface PDFPreviewProps {
  resource: Resource;
}

export default function PDFPreview({ resource }: PDFPreviewProps) {
  return (
    <div className="resource-detail-section mt-8 sm:mt-12 font-outfit">
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#009FA8]/15 text-[#009FA8] border border-[#009FA8]/30">
            <Eye size={20} />
          </div>

          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#009FA8]">
              VISUAL PREVIEW
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--color-text)] tracking-tight">
              Preview the Resource
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm text-[var(--color-text-muted)]">
              Explore the first page before downloading the complete PDF.
            </p>
          </div>
        </div>
      </div>

      <Link
        href={resource.pdf}
        target="_blank"
        onClick={() => trackDownload(resource, "preview")}
        className="group relative block overflow-hidden rounded-2xl border border-[var(--color-border)] shadow-xl hover:border-[#009FA8]/50 transition-all duration-300"
      >
        <div className="relative aspect-[3/4] sm:aspect-[16/10] md:aspect-[3/4]">
          <Image
            src={resource.previewImage}
            alt={`${resource.title} Preview`}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-102"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-95" />

          {/* Floating Stage Plate in Preview */}
          <div className="absolute bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-6">
            <div className="rounded-xl border border-white/20 bg-[#11134D]/95 p-4 sm:p-5 backdrop-blur-xl shadow-2xl transition-all duration-300 group-hover:translate-y-[-2px]">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-[#009FA8] p-2 text-[#11134D] shrink-0">
                  <FileText size={18} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm sm:text-base font-extrabold text-[#F4F1EA] truncate">
                    {resource.title}
                  </p>
                  <p className="text-xs text-[#A5A8C7]">
                    First page preview available in high resolution
                  </p>
                </div>
              </div>

              <div className="mt-3.5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-white/10 pt-3">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#009FA8]">
                    READY TO INSPECT
                  </span>
                  <p className="text-[11px] text-[#A5A8C7]">
                    Click to launch direct PDF viewer
                  </p>
                </div>

                <div className="btn-resource-primary !py-2 !px-4 !text-xs self-start sm:self-auto">
                  <Eye size={14} />
                  <span>Open Preview</span>
                  <ArrowUpRight size={14} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}