import { prisma } from "@/lib/prisma";

const styles = `body{margin:0;min-height:100vh;display:grid;place-items:center;padding:16px;box-sizing:border-box;background:#F4F1EA;color:#11134D;font-family:system-ui,sans-serif}
main{width:100%;max-width:26rem;box-sizing:border-box;background:#fff;border-radius:12px;border-top:4px solid #009FA8;padding:32px;text-align:center}
.brand{font-weight:700;font-size:1.25rem}
button{background:#009FA8;color:#11134D;border:0;border-radius:8px;padding:14px 24px;font:700 1rem system-ui,sans-serif;cursor:pointer}
a{color:#11134D}`;

const page = (title: string, body: string, status = 200) =>
    new Response(
        `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title} | Aformix</title><style>${styles}</style><body><main><p class="brand">Aformix</p><h1>${title}</h1>${body}<p><a href="/">Back to Aformix</a></p></main></body></html>`,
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
        return page(label, `<form method="post"><button>${label}</button></form>`);
    }

    await prisma.newsletterSubscriber.update({
        where: { id: subscriber.id },
        data: action === "confirm"
            ? { confirmedAt: new Date(), unsubscribedAt: null }
            : { unsubscribedAt: new Date() },
    });
    return action === "confirm"
        ? page("You're subscribed", `<p>Thanks for joining. <a href="/blog">Read the latest articles</a>.</p>`)
        : page("You're unsubscribed", "<p>You will not receive further updates from us.</p>");
}
