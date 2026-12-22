"use client";

import React from "react";
import { getAllResources } from "@/lib/resources";
import { trackDownload } from "@/components/resources/trackDownload";
import type { Resource } from "@/types/resource";

interface BlogArticleContentProps {
    html: string;
}

export function findDownloadResourceByHref(href: string | null, origin: string): Resource | null {
    if (!href) return null;

    let pathname = "";
    try {
        const resolved = new URL(href, origin);
        if (resolved.origin !== origin) return null;
        pathname = resolved.pathname;
    } catch {
        return null;
    }

    if (!pathname.startsWith("/downloads/") || !pathname.endsWith(".pdf")) {
        return null;
    }

    return getAllResources().find((r) => r.pdf === pathname) ?? null;
}

export default function BlogArticleContent({ html }: BlogArticleContentProps) {
    const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
        const target = event.target as HTMLElement | null;
        const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
        if (!link) return;

        const resource = findDownloadResourceByHref(link.getAttribute("href"), window.location.origin);
        if (!resource) return;

        trackDownload(resource, "article");
    };

    return (
        <div
            className="tiptap blog-content leading-relaxed text-base sm:text-lg text-[var(--color-text)] space-y-6 break-words [overflow-wrap:anywhere]"
            onClick={handleClick}
            dangerouslySetInnerHTML={{ __html: html }}
        />
    );
}
