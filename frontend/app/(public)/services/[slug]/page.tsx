import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { servicesData } from "@/constants/servicesData";

import { generateSEO } from "@/lib/seo";

import ServiceHero from "@/components/services/ServiceHero";
import ProblemSection from "@/components/services/ProblemSection";
import SolutionSection from "@/components/services/SolutionSection";
import FeatureGrid from "@/components/services/FeatureGrid";
import BenefitsSection from "@/components/services/BenefitsSection";
import TechnologyStack from "@/components/services/TechnologyStack";
import ProcessTimeline from "@/components/services/ProcessTimeline";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import Divider from "@/components/Divider";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

const servicePlanMap: Record<string, string> = {
  "custom-development": "/contact?plan=build",
  "saas-development": "/contact?plan=build",
  "mobile-app-development": "/contact?plan=build",
  // All other services default to plain /contact:
  "crm-development": "/contact",
  "web-application-development": "/contact",
  "erp-solutions": "/contact",
  "e-commerce-development": "/contact",
  "hospital-management-systems": "/contact",
  "mern-stack-development": "/contact",
  "full-stack-solutions": "/contact",
  seo: "/contact",
  "ui-ux-design": "/contact",
  "portfolio-websites": "/contact",
  "wordpress-development": "/contact",
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const service = servicesData[slug];

  if (!service) {
    notFound();
  }

  return {
    ...generateSEO({
      title: service.seo.title,
      description: service.seo.description,
      path: `/services/${slug}`,
      keywords: service.seo.keywords
        ? service.seo.keywords.split(",").map((keyword) => keyword.trim()).filter(Boolean)
        : [],
    }),
    robots: {
      index: false,
      follow: true,
    },
  };
}

export default async function ServicePage({
  params,
}: PageProps) {
  const { slug } = await params;

  const service = servicesData[slug];

  if (!service) {
    notFound();
  }

  const contactHref = servicePlanMap[slug] || "/contact";

  return (
    <div className="services-detail-page bg-[var(--color-bg)] min-h-screen">
      <ServiceHero
        badge={service.badge}
        headline={service.heroHeadline}
        valueProposition={service.valueProposition}
        description={service.heroDescription}
        heroVariant={service.heroVariant}
        contactHref={contactHref}
      />

      <Divider />

      <ProblemSection problems={service.problems} />

      <Divider />

      <SolutionSection solution={service.solution} />

      <Divider />

      <FeatureGrid features={service.features} />

      <Divider />

      <BenefitsSection benefits={service.benefits} />

      <Divider />

      <ProcessTimeline process={service.process} />

      <Divider />

      <TechnologyStack techStack={service.techStack} />

      <Divider />

      <ServiceFAQ faqs={service.faqs} />

      <Divider />

      <ServiceCTA description={service.ctaDescription} contactHref={contactHref} />
    </div>
  );
}

