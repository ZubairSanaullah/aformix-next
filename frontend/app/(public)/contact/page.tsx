import { Suspense } from "react";
import { generateSEO } from "@/lib/seo";
import Contact from "@/components/Contact";

export const metadata = generateSEO({
  title: "Contact Aformix: Discuss Your Web or SaaS App Project",
  description:
    "Contact Aformix to discuss building new software products, modernizing existing software systems, or scaling engineering capacity.",
  path: "/contact",
});

interface ContactPageProps {
  searchParams?: Promise<{ plan?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const resolvedParams = searchParams ? await searchParams : undefined;

  return (
    <div className="pt-24">
      <Suspense fallback={null}>
        <Contact initialPlan={resolvedParams?.plan} headingLevel="h1" />
      </Suspense>
    </div>
  );
}