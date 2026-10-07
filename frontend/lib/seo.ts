import type { Metadata } from "next";
import { DEFAULT_KEYWORDS, SITE_NAME, SITE_URL } from "@/constants/seo";

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  noIndex?: boolean;
  follow?: boolean;
  image?: string;
  imageAlt?: string;
}

export function generateSEO({
  title,
  description,
  path = "",
  keywords = [],
  noIndex = false,
  follow,
  image,
  imageAlt,
}: SEOProps): Metadata {
  const raw = title.replace(/\s*\|\s*Aformix\s*$/i, "").trim();
  const finalTitle = /Aformix/i.test(raw) ? raw : `${raw} | ${SITE_NAME}`;
  const normalizedPath = path.startsWith("/") ? path : path ? `/${path}` : "";
  const url = `${SITE_URL}${normalizedPath}`;

  const isIndex = !noIndex;
  const isFollow = follow !== undefined ? follow : isIndex;

  const openGraphImages = image
    ? [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt || finalTitle,
        },
      ]
    : undefined;

  const twitterImages = image ? [image] : undefined;

  return {
    metadataBase: new URL(SITE_URL),

    title: {
      absolute: finalTitle,
    },
    description,

    robots: {
      index: isIndex,
      follow: isFollow,
    },

    keywords: [...new Set([...DEFAULT_KEYWORDS, ...keywords])],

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
      ...(openGraphImages ? { images: openGraphImages } : {}),
    },

    twitter: {
      card: "summary_large_image",
      title: finalTitle,
      description,
      ...(twitterImages ? { images: twitterImages } : {}),
      creator: "@Afromixtech",
      site: "@Afromixtech",
    },
  };
}