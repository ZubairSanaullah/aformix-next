import React from "react";
import { SITE_URL } from "@/constants/seo";
import { NYMBO_BETA_CONTENT } from "@/constants/nymboBetaContent";

export default function BetaStructuredData() {
  const { faq } = NYMBO_BETA_CONTENT;

  const webpageSchema = {
    "@type": "WebPage",
    "@id": `${SITE_URL}/nymbo/beta#webpage`,
    name: "NYMBO private beta for Android | Aformix",
    description:
      "Apply to join the NYMBO private beta on Android. We are inviting a first cohort of 10 testers to try the household app before public release.",
    url: `${SITE_URL}/nymbo/beta`,
    inLanguage: "en",
    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
    },
  };

  const breadcrumbsSchema = {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "NYMBO",
        item: `${SITE_URL}/nymbo`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Private beta",
        item: `${SITE_URL}/nymbo/beta`,
      },
    ],
  };

  const faqSchema = {
    "@type": "FAQPage",
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [webpageSchema, breadcrumbsSchema, faqSchema],
  };

  // Escape < as \u003c for XSS safety in HTML script tag
  const serialized = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialized }}
    />
  );
}
