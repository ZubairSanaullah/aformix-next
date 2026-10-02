import { SITE_URL } from "@/constants/seo";
import { Product } from "@/types/product";

interface ProductStructuredDataProps {
  product: Product;
}

export default function ProductStructuredData({
  product,
}: ProductStructuredDataProps) {
  const operatingSystem =
    "platforms" in product &&
    Array.isArray(product.platforms) &&
    product.platforms.length > 0
      ? product.platforms.join(", ")
      : undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    description: product.description,
    url: `${SITE_URL}${product.route}`,
    applicationCategory:
      product.category === "mobile-apps"
        ? "MobileApplication"
        : "BusinessApplication",
    ...(operatingSystem ? { operatingSystem } : {}),
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
    },
    author: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
    },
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
