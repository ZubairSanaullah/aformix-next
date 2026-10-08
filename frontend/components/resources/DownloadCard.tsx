"use client";

import { FileText, Clock, HardDrive, BadgeInfo } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import DownloadButton from "./DownloadButton";
import type { Resource } from "@/types/resource";

interface DownloadCardProps {
  resource: Resource;
}

export default function DownloadCard({ resource }: DownloadCardProps) {
  const handleDownload = () => {
    trackEvent("resource_download", {
      resource_title: resource.title,
      resource_slug: resource.slug,
      category: resource.category,
      file_size: resource.fileSize,
      file_type: "pdf",
    });
  };

  return (
    <div className="resource-stage-plate p-6 sm:p-8 flex flex-col justify-between font-outfit">
      {/* Architectural Grid Overlay */}
      <div className="resource-stage-grid" aria-hidden="true" />

      {/* Top Glowing Beam */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#009FA8] to-transparent opacity-90"
        aria-hidden="true"
      />

      <div className="relative z-10">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-12 h-12 rounded-xl bg-[#009FA8]/15 border border-[#009FA8]/30 flex items-center justify-center text-[#009FA8] shrink-0">
            <FileText size={22} />
          </div>

          <div>
            <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-[#009FA8]">
              OFFLINE COPY // PDF FORMAT
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#F4F1EA] tracking-tight">
              Download this resource
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#A5A8C7] leading-relaxed">
              Instant access to the complete PDF guide for offline reading and team reference.
            </p>
          </div>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6 p-4 rounded-xl bg-white/5 border border-white/10">
          <div className="flex items-center gap-2.5">
            <FileText size={16} className="text-[#009FA8] shrink-0" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-[#A5A8C7]">Pages</p>
              <p className="text-xs sm:text-sm font-bold text-[#F4F1EA]">{resource.pages} Pages</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Clock size={16} className="text-[#009FA8] shrink-0" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-[#A5A8C7]">Reading Time</p>
              <p className="text-xs sm:text-sm font-bold text-[#F4F1EA]">{resource.readingTime} min</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <HardDrive size={16} className="text-[#009FA8] shrink-0" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-[#A5A8C7]">File Size</p>
              <p className="text-xs sm:text-sm font-bold text-[#F4F1EA]">{resource.fileSize}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <BadgeInfo size={16} className="text-[#009FA8] shrink-0" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-[#A5A8C7]">Version</p>
              <p className="text-xs sm:text-sm font-bold text-[#F4F1EA]">{resource.version}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Button */}
      <div className="relative z-10 pt-2 border-t border-white/10">
        <DownloadButton
          href={resource.pdf}
          label="Download Free PDF"
          onClick={handleDownload}
        />
      </div>
    </div>
  );
}