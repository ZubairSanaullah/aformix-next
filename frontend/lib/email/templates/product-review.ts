import { renderAformixEmailLayout } from "./base";

export interface ProductReviewEmailProps {
    recipientName?: string | null;
    productName: string;
    authorName: string;
    rating: number;
    reviewTitle?: string | null;
    reviewContent?: string | null;
    submittedAt?: Date;
    moderationUrl: string;
}

function escapeHtml(str: string): string {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

export function generateProductReviewEmail(props: ProductReviewEmailProps): {
    subject: string;
    html: string;
    text: string;
} {
    const greeting = props.recipientName ? `Hello ${escapeHtml(props.recipientName)},` : "Hello,";
    const plainGreeting = props.recipientName ? `Hello ${props.recipientName},` : "Hello,";
    const safeProduct = escapeHtml(props.productName.toUpperCase());
    const safeAuthor = escapeHtml(props.authorName);
    const safeTitle = props.reviewTitle ? escapeHtml(props.reviewTitle) : null;
    const clampedRating = Math.max(1, Math.min(5, Math.round(props.rating)));
    const stars = "★".repeat(clampedRating) + "☆".repeat(5 - clampedRating);

    // Truncate snippet to 200 characters to prevent unbounded email payload
    const snippet = props.reviewContent
        ? props.reviewContent.length > 200
            ? props.reviewContent.slice(0, 197) + "..."
            : props.reviewContent
        : null;
    const safeSnippet = snippet ? escapeHtml(snippet) : null;

    const dateStr = (props.submittedAt ?? new Date()).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });

    const subject = `Product Review Awaiting Moderation: ${props.productName.toUpperCase()} (${clampedRating}/5)`;

    const contentHtml = `
        <p class="text">${greeting}</p>
        <p class="text">
            A new community review has been submitted for <strong>${safeProduct}</strong> and requires administrator moderation before public publication.
        </p>
        <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 20px; margin: 24px 0;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px;">
                <span style="font-size: 18px; font-weight: 700; color: #F59E0B; letter-spacing: 2px;">
                    ${stars}
                </span>
                <span style="font-size: 12px; font-weight: 600; color: #64748B; background: #E2E8F0; border-radius: 6px; padding: 2px 8px;">
                    ${safeProduct}
                </span>
            </div>
            ${safeTitle ? `<p style="margin: 0 0 8px 0; font-size: 15px; font-weight: 700; color: #0F172A;">${safeTitle}</p>` : ""}
            ${safeSnippet ? `<p style="margin: 0 0 12px 0; font-size: 14px; color: #334155; font-style: italic;">&ldquo;${safeSnippet}&rdquo;</p>` : ""}
            <p style="margin: 0; font-size: 12px; color: #94A3B8;">
                Submitted by <strong>${safeAuthor}</strong> &bull; ${dateStr}
            </p>
        </div>
        <p class="text">
            Please review this submission to approve or reject it according to Aformix community guidelines.
        </p>
    `;

    const html = renderAformixEmailLayout({
        title: "Product Review Awaiting Moderation",
        preheader: `New ${clampedRating}-star review for ${safeProduct} by ${safeAuthor}`,
        contentHtml,
        actionButton: {
            text: "Open Review Moderation",
            url: props.moderationUrl,
        },
        footerNote: "You received this email because you are an administrator for Aformix Workspace.",
    });

    const text = `${plainGreeting}

A new review for ${props.productName.toUpperCase()} requires moderation:

Rating: ${clampedRating}/5 (${stars})
Author: ${props.authorName}
${props.reviewTitle ? `Title: ${props.reviewTitle}\n` : ""}${snippet ? `Review: "${snippet}"\n` : ""}Date: ${dateStr}

Moderate reviews at:
${props.moderationUrl}

---
You received this email because you are an administrator for Aformix Workspace.`;

    return { subject, html, text };
}
