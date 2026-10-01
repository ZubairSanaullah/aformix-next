import { generateSEO } from "@/lib/seo";
import TermsOfServicePage from "./TermsOfService";

export const metadata = generateSEO({
  title: "Terms of Service | Aformix",
  description:
    "Read the terms of service for Aformix.",
  path: "/terms-of-service",
});

export default function TermsOfServiceRoutePage() {
  return <TermsOfServicePage />;
}