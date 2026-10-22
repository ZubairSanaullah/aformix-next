import { sanitizeArticleHtml } from "@/lib/kb/sanitize";

/**
 * Sanitizes rich-text HTML for blog articles before public rendering,
 * guarding against XSS while preserving TipTap formatting (headings, lists, code blocks, images).
 */
export function sanitizeBlogContent(html: string): string {
    if (!html || typeof html !== "string") {
        return "";
    }
    return sanitizeArticleHtml(html);
}
