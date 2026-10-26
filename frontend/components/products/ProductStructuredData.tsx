import { SITE_URL } from "@/constants/seo";
import { Product } from "@/types/product";
import { NYMBO_FAQS } from "@/constants/nymboListingData";

interface ProductStructuredDataProps {
  product: Product;
}

export default function ProductStructuredData({
  product,
}: ProductStructuredDataProps) {
  const isAforden = product.id === "aforden";
  const isNymbo = product.id === "nymbo";

  const appSchema = isAforden
    ? {
        "@type": "WebApplication",
        name: product.name,
        description: product.description,
        url: "https://aforden.aformix.com",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        creator: {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
        },
        publisher: {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
        },
      }
    : {
        "@type": "SoftwareApplication",
        name: product.name,
        description: product.description,
        url: `${SITE_URL}${product.route}`,
        applicationCategory: "LifestyleApplication",
        operatingSystem: "Android",
        creator: {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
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
        name: "Products",
        item: `${SITE_URL}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${SITE_URL}${product.route}`,
      },
    ],
  };

  const faqSchema = isNymbo
    ? {
        "@type": "FAQPage",
        mainEntity: NYMBO_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      }
    : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      appSchema,
      breadcrumbsSchema,
      ...(faqSchema ? [faqSchema] : []),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd),
      }}
    />
  );
}
