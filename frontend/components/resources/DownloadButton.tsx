"use client";

import Link from "next/link";
import { ArrowDownToLine } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Resource } from "@/types/resource";
import { trackDownload, type DownloadPlacement } from "./trackDownload";

interface DownloadButtonProps {
  resource: Resource;
  placement: DownloadPlacement;
  label?: string;
  compact?: boolean;
  children?: React.ReactNode;
  className?: string;
}

export default function DownloadButton({
  resource,
  placement,
  label = "Download Free PDF",
  compact = false,
  children,
  className = "",
}: DownloadButtonProps) {
  return (
    <Link
      href={resource.pdf}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={cn("w-full block", className)}
      onClick={() => trackDownload(resource, placement)}
    >
      <div
        className={cn(
          "btn-resource-primary w-full text-center flex items-center justify-center gap-2 cursor-pointer shadow-md",
          compact ? "py-2.5 px-4 text-[11px]" : "py-3.5 px-6 text-xs sm:text-sm"
        )}
      >
        {children ? (
          children
        ) : (
          <>
            <ArrowDownToLine size={16} className="shrink-0" />
            <span>{label}</span>
          </>
        )}
      </div>
    </Link>
  );
}