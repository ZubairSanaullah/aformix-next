import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getProductBySlug,
  getAllProducts,
} from "@/constants/productsData";
import { generateSEO } from "@/lib/seo";
import NymboFullLaunchExperience from "@/components/products/NymboFullLaunchExperience";
import MobileAppProductTemplate from "@/components/products/MobileAppProductTemplate";
import SoftwareProductTemplate from "@/components/products/SoftwareProductTemplate";
import ProductStructuredData from "@/components/products/ProductStructuredData";
import { MobileAppProduct, SoftwareProduct } from "@/types/product";

interface PageProps {
  params: Promise<{
    product: string;
  }>;
}

export async function generateStaticParams() {
  const products = getAllProducts();
  return products.map((product) => ({
    product: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { product: slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return generateSEO({
    title: product.seo.title,
    description: product.seo.description,
    path: product.route,
    keywords: product.seo.keywords,
  });
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { product: slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  let content: React.ReactNode = null;
  if (product.id === "nymbo") {
    content = <NymboFullLaunchExperience />;
  } else if (product.category === "mobile-apps") {
    content = <MobileAppProductTemplate product={product as MobileAppProduct} />;
  } else if (product.category === "software") {
    content = <SoftwareProductTemplate product={product as SoftwareProduct} />;
  } else {
    notFound();
  }

  return (
    <div className="relative bg-[var(--color-bg)] transition-colors duration-300">
      <ProductStructuredData product={product} />
      {content}
    </div>
  );
}

