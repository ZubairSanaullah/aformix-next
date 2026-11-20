import type { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import NymboPrivacyPolicy from "./NymboPrivacyPolicy";
import CookieConsent from "@/components/CookieConsent";
import "@/styles/products.css";

export const metadata: Metadata = generateSEO({
  title: "NYMBO Privacy Policy | Aformix",
  description:
    "Understand how NYMBO and Aformix protect household data, domestic commitments, file attachments, and notifications with access-mediated security and privacy.",
  path: "/nymbo/privacy-policy",
  keywords: [
    "NYMBO Privacy Policy",
    "NYMBO Data Safety",
    "Household App Privacy",
    "Aformix Privacy",
  ],
});

export default function NymboPrivacyPolicyPage() {
  return (
    <>
      <NymboPrivacyPolicy />
      <CookieConsent />
    </>
  );
}
