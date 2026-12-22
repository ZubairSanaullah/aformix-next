import { trackEvent } from "@/lib/analytics";
import type { Resource } from "@/types/resource";

export type DownloadPlacement = "quick" | "sidebar" | "card" | "mobile_bar" | "preview" | "article";

// One event name for every PDF link; `placement` tells the buttons apart.
export function trackDownload(resource: Resource, placement: DownloadPlacement) {
  trackEvent("resource_download", {
    resource_title: resource.title,
    resource_slug: resource.slug,
    category: resource.category,
    file_size: resource.fileSize,
    file_type: "pdf",
    placement,
  });
}
