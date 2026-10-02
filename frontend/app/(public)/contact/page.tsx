import { Suspense } from "react";
import { generateSEO } from "@/lib/seo";
import Contact from "@/components/Contact";

export const metadata = generateSEO({
  title: "Contact Aformix | Digital Product Studio",
  description:
    "Contact Aformix to discuss building new digital products, modernizing existing software systems, or scaling engineering capacity.",
  path: "/contact",
});

interface ContactPageProps {
  searchParams?: Promise<{ plan?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const resolvedParams = searchParams ? await searchParams : undefined;

  return (
    <main className="pt-24">
      <Suspense fallback={null}>
        <Contact initialPlan={resolvedParams?.plan} headingLevel="h1" />
      </Suspense>
    </main>
  );
}