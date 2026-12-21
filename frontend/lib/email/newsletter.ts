import { SITE_URL } from "@/constants/seo";
import { sendEmail } from "./client";

export async function sendNewsletterConfirmation(to: string, token: string) {
    const confirm = `${SITE_URL}/api/newsletter/confirm?token=${token}`;
    const unsubscribe = `${SITE_URL}/api/newsletter/unsubscribe?token=${token}`;

    return sendEmail({
        to,
        replyTo: "hello@aformix.com",
        subject: "Confirm your Aformix subscription",
        text: `Confirm your subscription to Aformix engineering and product insights:\n${confirm}\n\nDidn't ask for this? Ignore this email, or remove your address:\n${unsubscribe}`,
        html: `<p>Confirm your subscription to Aformix engineering and product insights.</p><p><a href="${confirm}">Confirm subscription</a></p><p style="font-size:12px;color:#666">Didn't ask for this? Ignore this email, or <a href="${unsubscribe}">remove your address</a>.</p>`,
    });
}
