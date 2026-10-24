import { renderAformixEmailLayout } from "./base";

export interface BlogSubmissionEmailProps {
    recipientName?: string | null;
    postTitle: string;
    authorName: string;
    submittedAt?: Date;
    reviewUrl: string;
}

function escapeHtml(str: string): string {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

export function generateBlogSubmissionEmail(props: BlogSubmissionEmailProps): {
    subject: string;
    html: string;
    text: string;
} {
    const greeting = props.recipientName ? `Hello ${escapeHtml(props.recipientName)},` : "Hello,";
    const plainGreeting = props.recipientName ? `Hello ${props.recipientName},` : "Hello,";
    const safeTitle = escapeHtml(props.postTitle);
    const safeAuthor = escapeHtml(props.authorName);
    const dateStr = (props.submittedAt ?? new Date()).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });

    const subject = `Editorial Review Required: "${props.postTitle}"`;

    const contentHtml = `
        <p class="text">${greeting}</p>
        <p class="text">
            A new blog post has been submitted for review by <strong>${safeAuthor}</strong> and is currently awaiting editorial approval.
        </p>
        <div style="background: #F1F5F9; border-left: 4px solid #1A0F43; border-radius: 8px; padding: 16px 20px; margin: 24px 0;">
            <p style="margin: 0 0 6px 0; font-size: 16px; font-weight: 700; color: #0F172A;">
                ${safeTitle}
            </p>
            <p style="margin: 0; font-size: 13px; color: #64748B;">
                Author: <strong>${safeAuthor}</strong> &bull; Submitted: ${dateStr}
            </p>
        </div>
        <p class="text">
            As an administrator, please review the draft for quality, editorial alignment, and SEO completeness before publishing.
        </p>
    `;

    const html = renderAformixEmailLayout({
        title: "New Blog Submission Awaiting Approval",
        preheader: `Editorial review requested for "${safeTitle}" by ${safeAuthor}`,
        contentHtml,
        actionButton: {
            text: "Review & Moderate Post",
            url: props.reviewUrl,
        },
        footerNote: "You received this email because you are an administrator for Aformix Workspace.",
    });

    const text = `${plainGreeting}

A new blog post has been submitted for editorial review:

Title: "${props.postTitle}"
Author: ${props.authorName}
Submitted: ${dateStr}

Review and moderate the post at:
${props.reviewUrl}

---
You received this email because you are an administrator for Aformix Workspace.`;

    return { subject, html, text };
}
