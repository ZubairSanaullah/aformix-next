import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToString } from "react-dom/server";
import BlogArticleContent, {
    findDownloadResourceByHref,
} from "@/components/blog/BlogArticleContent";
import { getResourceBySlug } from "@/lib/resources";
import { trackDownload } from "@/components/resources/trackDownload";

const trackEventMock = vi.fn();
vi.mock("@/lib/analytics", () => ({
    trackEvent: (...args: unknown[]) => trackEventMock(...args),
}));

describe("BlogArticleContent & SaaS Security Checklist resource", () => {
    beforeEach(() => {
        trackEventMock.mockClear();
    });

    it("registers saas-security-checklist resource with the approved PDF", () => {
        const resource = getResourceBySlug("saas-security-checklist");
        expect(resource).toBeDefined();
        expect(resource?.pdf).toBe("/downloads/SaaS-Security-Pre-Launch-Checklist.pdf");
        expect(resource?.pages).toBe(2);
        expect(resource?.type).toBe("Checklist");
        expect(resource?.category).toBe("Development");
    });

    it("matches relative and same-origin absolute PDF links", () => {
        const rel = findDownloadResourceByHref(
            "/downloads/SaaS-Security-Pre-Launch-Checklist.pdf",
            "https://www.aformix.com"
        );
        expect(rel?.slug).toBe("saas-security-checklist");

        const abs = findDownloadResourceByHref(
            "https://www.aformix.com/downloads/SaaS-Security-Pre-Launch-Checklist.pdf",
            "https://www.aformix.com"
        );
        expect(abs?.slug).toBe("saas-security-checklist");
    });

    it("ignores cross-origin, non-PDF, and unregistered download links", () => {
        expect(
            findDownloadResourceByHref(
                "https://evil.example/downloads/SaaS-Security-Pre-Launch-Checklist.pdf",
                "https://www.aformix.com"
            )
        ).toBeNull();
        expect(
            findDownloadResourceByHref("/blog/saas-security-checklist", "https://www.aformix.com")
        ).toBeNull();
        expect(
            findDownloadResourceByHref("/downloads/unknown-file.pdf", "https://www.aformix.com")
        ).toBeNull();
        expect(findDownloadResourceByHref(null, "https://www.aformix.com")).toBeNull();
    });

    it("dispatches resource_download event with article placement", () => {
        const resource = getResourceBySlug("saas-security-checklist")!;
        trackDownload(resource, "article");

        expect(trackEventMock).toHaveBeenCalledTimes(1);
        expect(trackEventMock).toHaveBeenCalledWith("resource_download", {
            resource_title: resource.title,
            resource_slug: resource.slug,
            category: resource.category,
            file_size: resource.fileSize,
            file_type: "pdf",
            placement: "article",
        });
    });

    it("renders sanitized article HTML with the expected blog content container classes", () => {
        const html = renderToString(
            <BlogArticleContent html='<p><a href="/downloads/SaaS-Security-Pre-Launch-Checklist.pdf">Download PDF</a></p>' />
        );
        expect(html).toContain("tiptap blog-content");
        expect(html).toContain('href="/downloads/SaaS-Security-Pre-Launch-Checklist.pdf"');
    });
});
