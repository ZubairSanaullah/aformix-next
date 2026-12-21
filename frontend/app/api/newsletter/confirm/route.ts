import { handleNewsletterLink } from "@/lib/newsletter-page";

const handle = (request: Request) => handleNewsletterLink(request, "confirm");

export { handle as GET, handle as POST };
