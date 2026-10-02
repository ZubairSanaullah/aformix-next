import { generateSEO } from "@/lib/seo";
import TermsOfServicePage from "./TermsOfService";

export const metadata = generateSEO({
  title: "Terms of Service | Aformix",
  description:
    "Review the terms and conditions governing the use of Aformix websites, software development services, project engagements, and digital products.",
  path: "/terms-of-service",
});

export default function TermsOfServiceRoutePage() {
  return <TermsOfServicePage />;
}