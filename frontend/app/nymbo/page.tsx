import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/constants/productsData";
import { generateSEO } from "@/lib/seo";
import NymboTeaserExperience from "@/components/products/NymboTeaserExperience";
import ProductStructuredData from "@/components/products/ProductStructuredData";
import "@/styles/products.css";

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
    <div className="relative bg-[#0C0B0E] min-h-screen">
      <ProductStructuredData product={nymboProduct} />
      <NymboTeaserExperience enableReveal={true} />
    </div>
  );
}


