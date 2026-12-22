import sanitizeHtml from "sanitize-html";

/**
 * Sanitizes article HTML before it's rendered on a PUBLIC, unauthenticated
 * page (blog posts and knowledge base articles).
 *
 * Uses `sanitize-html` to avoid heavy runtime jsdom / Node 24 ESM loader
 * incompatibilities in serverless functions.
 *
 * The allowlist below preserves only what TipTap extensions actually produce:
 * StarterKit, Underline, Link, Image, Highlight, TaskList/TaskItem, Table,
 * TextAlign (via style attr), and CodeBlockLowlight.
 *
 * Forms and interactive elements (like `<input>`) are strictly disallowed.
 */
const SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
    allowedTags: [
        "p",
        "br",
        "strong",
        "b",
        "em",
        "i",
        "u",
        "s",
        "strike",
        "mark",
        "a",
        "img",
        "ul",
        "ol",
        "li",
        "table",
        "thead",
        "tbody",
        "tfoot",
        "tr",
        "th",
        "td",
        "blockquote",
        "pre",
        "code",
        "h1",
        "h2",
        "h3",
        "h4",
        "hr",
        "span",
        "div",
    ],
    allowedAttributes: {
        a: ["href", "name", "target", "rel", "title"],
        img: ["src", "alt", "title"],
        ol: ["type"],
        li: ["data-type", "data-checked"],
        ul: ["data-type"],
        th: ["colspan", "rowspan", "scope"],
        td: ["colspan", "rowspan"],
        "*": ["class", "style", "title", "data-type", "data-checked"],
    },
    allowedStyles: {
        "*": {
            // TipTap text align: left, center, right, justify
            "text-align": [/^(?:left|right|center|justify)$/i],
            // TipTap highlight / text colors: hex, rgb, rgba, hsl
            "color": [
                /^(?:#[0-9a-fA-F]{3,8}|rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)|rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*[\d.]+\s*\)|hsl\(\s*\d+\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?\s*\))$/i,
            ],
            "background-color": [
                /^(?:#[0-9a-fA-F]{3,8}|rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)|rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*[\d.]+\s*\)|hsl\(\s*\d+\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?\s*\))$/i,
            ],
        },
    },
    allowedSchemes: ["http", "https", "mailto"],
    allowedSchemesAppliedToAttributes: ["href", "src"],
    allowProtocolRelative: false,
    disallowedTagsMode: "discard",
    transformTags: {
        a: (tagName, attribs) => {
            if (attribs.target === "_blank") {
                const currentRel = attribs.rel ? attribs.rel.trim().split(/\s+/) : [];
                const required = ["noopener", "noreferrer"];
                for (const r of required) {
                    if (!currentRel.includes(r)) {
                        currentRel.push(r);
                    }
                }
                attribs.rel = currentRel.join(" ");
            }
            return {
                tagName,
                attribs,
            };
        },
    },
    nonTextTags: [
        "script",
        "style",
        "textarea",
        "option",
        "noscript",
        "iframe",
        "object",
        "embed",
    ],
};

export function sanitizeArticleHtml(html: string): string {
    if (!html || typeof html !== "string") {
        return "";
    }
    return sanitizeHtml(html, SANITIZE_OPTIONS);
}
