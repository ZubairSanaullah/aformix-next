import type { Metadata } from "next";
import { generateSEO } from "@/lib/seo";
import { SITE_URL } from "@/constants/seo";
import BetaHeader from "@/components/nymbo-beta/BetaHeader";
import BetaHero from "@/components/nymbo-beta/BetaHero";
import BetaCapabilities from "@/components/nymbo-beta/BetaCapabilities";
import BetaBenefits from "@/components/nymbo-beta/BetaBenefits";
import BetaProcess from "@/components/nymbo-beta/BetaProcess";
import BetaApplication from "@/components/nymbo-beta/BetaApplication";
import BetaFaq from "@/components/nymbo-beta/BetaFaq";
import BetaFooter from "@/components/nymbo-beta/BetaFooter";
import BetaStructuredData from "@/components/nymbo-beta/BetaStructuredData";
import BetaAnalytics from "@/components/nymbo-beta/BetaAnalytics";

export async function generateMetadata(): Promise<Metadata> {
  return generateSEO({
    title: "NYMBO private beta for Android | Aformix",
    description:
      "Apply to join the NYMBO private beta on Android. We are inviting a first cohort of 10 testers to try the household app before public release.",
    path: "/nymbo/beta",
    image: `${SITE_URL}/nymbo/beta/opengraph-image`,
    imageAlt: "NYMBO private beta for Android",
  });
}

export default function NymboBetaPage() {
  return (
    <>
      <BetaStructuredData />
      <BetaAnalytics />
      <BetaHeader />
      <main id="main-content" className="w-full">
        <BetaHero />
        <BetaCapabilities />
        <BetaBenefits />
        <BetaProcess />
        <BetaApplication />
        <BetaFaq />
      </main>
      <BetaFooter />
    </>
  );
}
