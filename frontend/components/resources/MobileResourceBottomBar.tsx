"use client";

import { useState } from "react";
import { ArrowDownToLine, Share2 } from "lucide-react";
import type { Resource } from "@/types/resource";
import { trackEvent } from "@/lib/analytics";
import ShareButtons from "./ShareButtons";

interface MobileResourceBottomBarProps {
  resource: Resource;
  url: string;
}

export default function MobileResourceBottomBar({
  resource,
  url,
}: MobileResourceBottomBarProps) {
  const [showShare, setShowShare] = useState(false);

  const handleDownload = () => {
    trackEvent("resource_download_mobile_bottom", {
      resource_title: resource.title,
      resource_slug: resource.slug,
      category: resource.category,
      file_type: "pdf",
    });
  };

  return (
    <div className="fixed bottom-4 left-3 right-3 z-40 mx-auto max-w-md lg:hidden transition-all duration-300 font-outfit">
      <div className="flex items-center gap-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/95 p-2.5 shadow-[0_12px_40px_rgba(17,19,77,0.2)] backdrop-blur-2xl">
        <button
          type="button"
          onClick={() => setShowShare(!showShare)}
          aria-label="Share resource"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-text)] transition-all active:scale-95 hover:border-[#009FA8] hover:text-[#009FA8] cursor-pointer"
        >
          <Share2 size={16} />
        </button>

        <a
          href={resource.pdf}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleDownload}
          className="btn-resource-primary flex-1 !h-11 !py-0 !px-4 !text-xs !shadow-none flex items-center justify-center gap-2"
        >
          <ArrowDownToLine size={15} />
          <span>Download Free PDF</span>
        </a>
      </div>

      {showShare && (
        <div className="mt-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/98 p-4 shadow-2xl backdrop-blur-2xl">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--color-text)]">
            Share this guide
          </p>
          <ShareButtons title={resource.title} url={url} />
        </div>
      )}
    </div>
  );
}
