import type { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import NymboRefundPolicy from "./NymboRefundPolicy";
import CookieConsent from "@/components/CookieConsent";
import "@/styles/products.css";

export const metadata: Metadata = generateSEO({
  title: "NYMBO Refund Policy | Aformix",
  description:
    "Refund policy for NYMBO Plus subscriptions. NYMBO is a product of Aformix.",
  path: "/nymbo/refund-policy",
  keywords: [
    "NYMBO Refund Policy",
    "NYMBO Refunds",
    "NYMBO Plus",
    "Paddle Refunds",
    "Aformix",
  ],
});

export default function NymboRefundPolicyPage() {
  return (
    <>
      <NymboRefundPolicy />
      <CookieConsent />
    </>
  );
}
