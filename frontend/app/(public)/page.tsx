import type { Metadata } from "next";
import HomeContent from "@/components/HomeContent";

const title = "Product Studio Building Software and Digital Products | Aformix";
const description =
  "Aformix is a product studio building software, systems, and digital products, including Aforden and NYMBO.";
const keywords = [
  "Aformix",
  "product studio",
  "software products",
  "digital products",
  "Aforden",
  "NYMBO",
];

export const metadata: Metadata = {
  metadataBase: new URL("https://www.aformix.com"),
  title: {
    absolute: title,
  },
  description,
  keywords,
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.aformix.com/",
    siteName: "Aformix",
    title,
    description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
    creator: "@Afromixtech",
    site: "@Afromixtech",
  },
};

export default function HomePage() {
  return <HomeContent />;
}