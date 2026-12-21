import { prisma } from "@/lib/prisma";

const page = (title: string, body: string, status = 200) =>
    new Response(
        `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title} | Aformix</title><body style="font-family:system-ui;max-width:32rem;margin:4rem auto;padding:0 1rem"><h1>${title}</h1>${body}<p><a href="/">Back to Aformix</a></p>`,
        { status, headers: { "Content-Type": "text/html; charset=utf-8", "Referrer-Policy": "no-referrer" } }
    );

// GET only shows a button, so email link scanners cannot confirm or unsubscribe anyone.
export async function handleNewsletterLink(request: Request, action: "confirm" | "unsubscribe") {
    const token = new URL(request.url).searchParams.get("token") ?? "";
    const subscriber = /^[a-f0-9]{64}$/.test(token)
        ? await prisma.newsletterSubscriber.findUnique({ where: { token } })
        : null;
    if (!subscriber) return page("Link not valid", "<p>Please subscribe again.</p>", 404);

    const label = action === "confirm" ? "Confirm subscription" : "Unsubscribe";
    if (request.method !== "POST") {
        return page(label, `<form method="post"><button style="padding:.75rem 1.5rem">${label}</button></form>`);
    }

    await prisma.newsletterSubscriber.update({
        where: { id: subscriber.id },
        data: action === "confirm"
            ? { confirmedAt: new Date(), unsubscribedAt: null }
            : { unsubscribedAt: new Date() },
    });
    return page(action === "confirm" ? "You're subscribed" : "You're unsubscribed", "");
}
