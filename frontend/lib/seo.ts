import type { Metadata } from "next";
import { DEFAULT_KEYWORDS, SITE_NAME, SITE_URL } from "@/constants/seo";

const DEFAULT_OG_IMAGE = "/og-image.png";

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
}

export function generateSEO({
  title,
  description,
  path = "",
  keywords = [],
}: SEOProps): Metadata {
  const raw = title.replace(/\s*\|\s*Aformix\s*$/i, "").trim();
  const finalTitle = /Aformix/i.test(raw) ? raw : `${raw} | ${SITE_NAME}`;
  const normalizedPath = path.startsWith("/") ? path : path ? `/${path}` : "";
  const url = `${SITE_URL}${normalizedPath}`;

  return {
    metadataBase: new URL(SITE_URL),

    title: {
      absolute: finalTitle,
    },
    description,

    robots: {
      index: true,
      follow: true,
    },

    keywords: [...new Set([
        ...DEFAULT_KEYWORDS,
        ...keywords
    ])],

    alternates: {
      canonical: url,
    },

    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: SITE_NAME,
      title: finalTitle,
      description,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: finalTitle,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: finalTitle,
      description,
      images: [DEFAULT_OG_IMAGE],

      creator: "@Afromixtech",
      site: "@Afromixtech",
    }
  };
}