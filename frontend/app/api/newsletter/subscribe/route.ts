import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { generateSecureToken } from "@/lib/security/tokens";
import { sendNewsletterConfirmation } from "@/lib/email/newsletter";

const schema = z.object({ email: z.string().trim().toLowerCase().pipe(z.email().max(254)) });
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
    if (!checkRateLimit(`newsletter:ip:${getClientIp(request)}`, 5, 15 * 60_000).success) {
        return fail("Too many attempts. Please try again later.", 429);
    }

    const parsed = schema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return fail("Please enter a valid email address.", 400);
    const { email } = parsed.data;

    // Same reply for new and existing addresses, so the form does not reveal who is subscribed.
    const ok = NextResponse.json({ ok: true });
    if (!checkRateLimit(`newsletter:email:${email}`, 2, 60 * 60_000).success) return ok;

    try {
        const subscriber = await prisma.newsletterSubscriber.upsert({
            where: { email },
            update: {},
            create: { email, token: generateSecureToken() },
        });
        if (subscriber.confirmedAt && !subscriber.unsubscribedAt) return ok;

        const sent = await sendNewsletterConfirmation(email, subscriber.token);
        return sent.success ? ok : fail("We couldn't send the email. Please try again later.", 502);
    } catch (error) {
        console.error("[Newsletter] subscribe failed", error instanceof Error ? error.name : "unknown");
        return fail("Something went wrong. Please try again later.", 500);
    }
}
