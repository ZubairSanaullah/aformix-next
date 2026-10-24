import { sendEmail } from "./client";
import { generateVerificationEmail, VerificationEmailProps } from "./templates/verification";
import { generateWelcomeEmail, WelcomeEmailProps } from "./templates/welcome";
import { generatePasswordResetEmail, PasswordResetEmailProps } from "./templates/password-reset";
import { generatePasswordChangedEmail, PasswordChangedEmailProps } from "./templates/password-changed";
import { generateBlogSubmissionEmail, BlogSubmissionEmailProps } from "./templates/blog-submission";
import { generateProductReviewEmail, ProductReviewEmailProps } from "./templates/product-review";

export type { BlogSubmissionEmailProps, ProductReviewEmailProps };


export async function sendVerificationEmail(params: {
    to: string;
    name?: string | null;
    otp: string;
}): Promise<{ success: boolean; error?: string }> {
    const { subject, html, text } = generateVerificationEmail({
        name: params.name,
        otp: params.otp,
    });

    return sendEmail({
        to: params.to,
        subject,
        html,
        text,
    });
}

export async function sendWelcomeEmail(params: {
    to: string;
    name?: string | null;
}): Promise<{ success: boolean; error?: string }> {
    const { subject, html, text } = generateWelcomeEmail({
        name: params.name,
    });

    return sendEmail({
        to: params.to,
        subject,
        html,
        text,
    });
}

export async function sendPasswordResetEmail(params: {
    to: string;
    name?: string | null;
    resetUrl: string;
}): Promise<{ success: boolean; error?: string }> {
    const { subject, html, text } = generatePasswordResetEmail({
        name: params.name,
        resetUrl: params.resetUrl,
    });

    return sendEmail({
        to: params.to,
        subject,
        html,
        text,
    });
}

export async function sendPasswordChangedEmail(params: {
    to: string;
    name?: string | null;
    timestamp?: Date;
}): Promise<{ success: boolean; error?: string }> {
    const { subject, html, text } = generatePasswordChangedEmail({
        name: params.name,
        timestamp: params.timestamp,
    });

    return sendEmail({
        to: params.to,
        subject,
        html,
        text,
    });
}

export async function sendBlogSubmissionEmail(params: {
    to: string;
    recipientName?: string | null;
    postTitle: string;
    authorName: string;
    submittedAt?: Date;
    reviewUrl: string;
}): Promise<{ success: boolean; messageId?: string; error?: string }> {
    const { subject, html, text } = generateBlogSubmissionEmail({
        recipientName: params.recipientName,
        postTitle: params.postTitle,
        authorName: params.authorName,
        submittedAt: params.submittedAt,
        reviewUrl: params.reviewUrl,
    });

    return sendEmail({
        to: params.to,
        subject,
        html,
        text,
    });
}

export async function sendProductReviewModerationEmail(params: {
    to: string;
    recipientName?: string | null;
    productName: string;
    authorName: string;
    rating: number;
    reviewTitle?: string | null;
    reviewContent?: string | null;
    submittedAt?: Date;
    moderationUrl: string;
}): Promise<{ success: boolean; messageId?: string; error?: string }> {
    const { subject, html, text } = generateProductReviewEmail({
        recipientName: params.recipientName,
        productName: params.productName,
        authorName: params.authorName,
        rating: params.rating,
        reviewTitle: params.reviewTitle,
        reviewContent: params.reviewContent,
        submittedAt: params.submittedAt,
        moderationUrl: params.moderationUrl,
    });

    return sendEmail({
        to: params.to,
        subject,
        html,
        text,
    });
}
