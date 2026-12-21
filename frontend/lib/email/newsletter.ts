import { SITE_URL } from "@/constants/seo";
import { sendEmail } from "./client";

export async function sendNewsletterConfirmation(to: string, token: string) {
    const confirm = `${SITE_URL}/api/newsletter/confirm?token=${token}`;
    const unsubscribe = `${SITE_URL}/api/newsletter/unsubscribe?token=${token}`;

    return sendEmail({
        to,
        replyTo: "hello@aformix.com",
        subject: "Confirm your Aformix subscription",
        text: `Confirm your subscription to Aformix engineering and product insights:\n${confirm}\n\nDidn't ask for this? Ignore this email, or unsubscribe:\n${unsubscribe}`,
        html: `<div style="background:#F4F1EA;padding:32px 16px;font-family:Arial,Helvetica,sans-serif;color:#11134D">
<div style="max-width:520px;margin:0 auto;background:#ffffff;border-radius:12px;border-top:4px solid #009FA8;padding:32px">
<p style="margin:0 0 24px;font-size:20px;font-weight:bold">Aformix</p>
<h1 style="margin:0 0 12px;font-size:24px">Confirm your subscription</h1>
<p style="margin:0 0 24px;font-size:15px;line-height:1.6">You asked for Aformix engineering and product insights. One click to check it's really you.</p>
<p style="margin:0 0 24px"><a href="${confirm}" style="display:inline-block;background:#009FA8;color:#11134D;font-weight:bold;text-decoration:none;padding:14px 24px;border-radius:8px">Confirm subscription</a></p>
<p style="margin:0;font-size:12px;line-height:1.6;color:#666666">Didn't ask for this? Ignore this email, or <a href="${unsubscribe}" style="color:#11134D">unsubscribe</a>.</p>
</div></div>`,
    });
}
