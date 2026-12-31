import type { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import NymboTerms from "./NymboTerms";
import CookieConsent from "@/components/CookieConsent";
import "@/styles/products.css";

export const metadata: Metadata = generateSEO({
  title: "NYMBO Terms of Service | Aformix",
  description:
    "Terms of service for NYMBO, a household management app run by Zubair Sanaullah, trading as Aformix.",
  path: "/nymbo/terms",
  keywords: [
    "NYMBO Terms of Service",
    "NYMBO Terms",
    "NYMBO Plus",
    "Aformix Terms",
  ],
});

export default function NymboTermsPage() {
  return (
    <>
      <NymboTerms />
      <CookieConsent />
    </>
  );
}
