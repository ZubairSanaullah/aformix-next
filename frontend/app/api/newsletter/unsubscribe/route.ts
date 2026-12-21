import { handleNewsletterLink } from "@/lib/newsletter-page";

const handle = (request: Request) => handleNewsletterLink(request, "unsubscribe");

export { handle as GET, handle as POST };
