import { generateSEO } from "@/lib/seo";
import PrivacyPolicyPage from "./PrivacyPolicy";

export const metadata = generateSEO({
  title: "Privacy Policy | Aformix",
  description:
    "Understand how Aformix collects, uses, and protects your personal details, technical data, and cookies when you use our website, products, and services.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyRoutePage() {
  return <PrivacyPolicyPage />;
}