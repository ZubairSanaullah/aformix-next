import { describe, it, expect } from "vitest";
import { sanitizeBlogContent } from "../sanitize";
import { sanitizeArticleHtml } from "@/lib/kb/sanitize";

describe("Blog & Knowledge Base Content Sanitization", () => {
    describe("sanitizeBlogContent & sanitizeArticleHtml tag allowlist", () => {
        it("preserves valid TipTap editorial markup", () => {
            const cleanHtml = `
                <h1>API Design Principles</h1>
                <h2>REST Semantics</h2>
                <p>Building <strong>resilient</strong>, <em>scalable</em>, and <u>maintainable</u> APIs.</p>
                <p>Strike this <strike>outdated</strike> or <s>deprecated</s> pattern and <mark>highlight</mark> this.</p>
                <ul>
                    <li>Idempotency</li>
                    <li>Pagination</li>
                </ul>
                <ol>
                    <li>Step one</li>
                    <li>Step two</li>
                </ol>
                <blockquote>Architecture is about trade-offs.</blockquote>
                <pre><code class="language-typescript">const apiKey = "secure";</code></pre>
                <hr />
                <p><a href="https://example.com/docs" target="_blank" rel="noopener noreferrer">Documentation</a></p>
                <img src="https://images.unsplash.com/photo-1" alt="API Diagram" title="Architecture" />
            `;

            const sanitized = sanitizeBlogContent(cleanHtml);

            expect(sanitized).toContain("<h1>API Design Principles</h1>");
            expect(sanitized).toContain("<h2>REST Semantics</h2>");
            expect(sanitized).toContain("<strong>resilient</strong>");
            expect(sanitized).toContain("<em>scalable</em>");
            expect(sanitized).toContain("<u>maintainable</u>");
            expect(sanitized).toContain("<li>Idempotency</li>");
            expect(sanitized).toContain("<blockquote>Architecture is about trade-offs.</blockquote>");
            expect(sanitized).toContain("<code class=\"language-typescript\">const apiKey = \"secure\";</code>");
            expect(sanitized).toContain("href=\"https://example.com/docs\"");
            expect(sanitized).toContain("alt=\"API Diagram\"");
        });

        it("preserves allowed attributes such as class, style, data-type", () => {
            const htmlWithAttrs = `<p style="text-align: center" class="lead-paragraph" data-type="callout">Centered text</p>`;
            const sanitized = sanitizeBlogContent(htmlWithAttrs);

            expect(sanitized).toContain("text-align: center");
            expect(sanitized).toContain("class=\"lead-paragraph\"");
            expect(sanitized).toContain("data-type=\"callout\"");
        });
    });

    describe("XSS Prevention & Malicious Markup Stripping", () => {
        it("strips active script tags and executable content", () => {
            const malicious = `<p>Safe text</p><script>alert("XSS attack!")</script><script src="https://evil.com/payload.js"></script>`;
            const sanitized = sanitizeBlogContent(malicious);

            expect(sanitized).not.toContain("<script");
            expect(sanitized).not.toContain("alert(");
            expect(sanitized).not.toContain("evil.com");
            expect(sanitized).toContain("<p>Safe text</p>");
        });

        it("strips event handler attributes (onerror, onload, onclick, onmouseover)", () => {
            const malicious = `
                <img src="invalid-img.png" onerror="alert(document.cookie)" />
                <a href="https://example.com" onclick="stealData()">Link</a>
                <p onmouseover="eval('exploit')">Hover me</p>
                <body onload="initMalware()">
            `;

            const sanitized = sanitizeBlogContent(malicious);

            expect(sanitized).not.toContain("onerror");
            expect(sanitized).not.toContain("alert");
            expect(sanitized).not.toContain("onclick");
            expect(sanitized).not.toContain("stealData");
            expect(sanitized).not.toContain("onmouseover");
            expect(sanitized).not.toContain("onload");
            expect(sanitized).not.toContain("initMalware");
        });

        it("neutralizes javascript: pseudo-protocols in links and attributes", () => {
            const malicious = `<a href="javascript:alert(1)">Click for free gift</a>`;
            const sanitized = sanitizeBlogContent(malicious);

            expect(sanitized).not.toContain("javascript:");
            expect(sanitized).not.toContain("alert(1)");
        });

        it("blocks dangerous embedded elements (iframe, embed, object)", () => {
            const malicious = `
                <iframe src="https://evil.com/phishing"></iframe>
                <object data="malware.swf"></object>
                <embed src="exploit.pdf"></embed>
            `;

            const sanitized = sanitizeBlogContent(malicious);

            expect(sanitized).not.toContain("<iframe");
            expect(sanitized).not.toContain("<object");
            expect(sanitized).not.toContain("<embed");
        });
    });

    describe("Input Edge Cases & Defensiveness", () => {
        it("returns an empty string when input is null, undefined, or empty string", () => {
            expect(sanitizeBlogContent("")).toBe("");
            expect(sanitizeBlogContent(null as any)).toBe("");
            expect(sanitizeBlogContent(undefined as any)).toBe("");
            expect(sanitizeBlogContent(12345 as any)).toBe("");
        });

        it("handles malformed unclosed HTML tags gracefully without throwing", () => {
            const malformed = "<p>Unclosed paragraph <strong>Bold text without closing";
            expect(() => sanitizeBlogContent(malformed)).not.toThrow();
            const sanitized = sanitizeBlogContent(malformed);
            expect(sanitized).toContain("Unclosed paragraph");
        });
    });
});
