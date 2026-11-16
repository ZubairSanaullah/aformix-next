import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import { getProductBySlug } from "@/constants/productsData";
import { generateSEO } from "@/lib/seo";
import NymboTeaserExperience from "@/components/products/NymboTeaserExperience";
import ProductStructuredData from "@/components/products/ProductStructuredData";
import "@/styles/products.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-nymbo-sans",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-nymbo-mono",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const product = getProductBySlug("nymbo");

  if (!product) {
    notFound();
  }

  return generateSEO({
    title: product.seo.title,
    description: product.seo.description,
    path: "/nymbo",
    keywords: product.seo.keywords,
  });
}

export default async function NymboPage() {
  const product = getProductBySlug("nymbo");

  if (!product) {
    notFound();
  }

  const nymboProduct = {
    ...product,
    route: "/nymbo",
  };

  return (
    <div
      className={`relative bg-[#F7F3E8] text-[#171613] min-h-screen ${plusJakarta.variable} ${geistMono.variable} font-sans selection:bg-[#4A2E4F] selection:text-[#F7F3E8]`}
    >
      <ProductStructuredData product={nymboProduct} />
      <NymboTeaserExperience enableReveal={true} />
    </div>
  );
}



