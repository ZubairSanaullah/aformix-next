import { Product, ProductCategory } from "@/types/product";

export const productsData: Record<string, Product> = {
  nymbo: {
    id: "nymbo",
    name: "NYMBO",
    slug: "nymbo",
    category: "mobile-apps",
    status: "in-development",
    statusLabel: "In Development",
    tagline: "Mobile-first household recurring-commitment management.",
    summary:
      "Mobile-first household recurring-commitment management designed for families and shared domestic spaces.",
    description:
      "NYMBO coordinates household obligations, recurring tasks, and shared commitments through a focused mobile-first interface designed to eliminate domestic friction.",
    iconName: "Smartphone",
    route: "/products/nymbo",
    featured: true,
    order: 1,
    seo: {
      title: "NYMBO | Mobile-First Household Recurring-Commitment Management | Aformix",
      description:
        "NYMBO is a mobile-first application for managing household recurring commitments and shared domestic obligations.",
      keywords: [
        "NYMBO",
        "Household Management",
        "Recurring Commitments",
        "Mobile App",
        "Family Organizer",
        "Aformix",
      ],
    },
    highlights: [
      "Household recurring obligation and commitment coordination",
      "Deterministic reminder and scheduling state machine",
      "Low-friction mobile-first interaction architecture",
    ],
    // TODO: populate with real, verified roadmap copy when available — do not fabricate
    // roadmapNote: undefined,
    // TODO: populate with real, verified security/architecture copy when available — do not fabricate
    // securityNote: undefined,
    platforms: ["iOS", "Android"],
    capabilities: [
      {
        title: "Recurring Commitment Tracking",
        description:
          "Track domestic bills, routine maintenance, and household agreements in one focused place.",
        iconName: "CheckCircle2",
      },
      {
        title: "Family & Co-Living Coordination",
        description:
          "Shared visibility across household members without clutter or redundant notifications.",
        iconName: "Users",
      },
      {
        title: "Deterministic Scheduling",
        description:
          "Structured state tracking for domestic commitments from pending to resolved.",
        iconName: "Calendar",
      },
    ],
    appInfo: {
      platformTarget: "iOS & Android",
      accessType: "Early Access / Development",
    },
  },
  aforden: {
    id: "aforden",
    name: "Aforden",
    slug: "aforden",
    category: "software",
    status: "in-development",
    statusLabel: "In Development",
    tagline: "Field-service operations software for dispatch, scheduling, work orders, and invoicing.",
    summary:
      "Enterprise platform engineered for dispatchers, technicians, and operations leaders to coordinate field workflows.",
    description:
      "Aforden modernizes commercial and residential field operations by integrating scheduling, technician dispatch, real-time inventory management, and automated invoicing into a single operational architecture.",
    iconName: "Layers",
    route: "/products/aforden",
    externalUrl: "https://aforden.aformix.com",
    featured: true,
    order: 1,
    seo: {
      title: "Aforden | Field Service Operations Software | Aformix",
      description:
        "Aforden is an enterprise field-service management platform for dispatch, scheduling, work orders, and invoicing, built by Aformix.",
      keywords: [
        "Aforden",
        "Field Service Management",
        "Dispatch Software",
        "Work Orders",
        "Technician Scheduling",
        "Invoicing",
        "Aformix",
      ],
    },
    highlights: [
      "Intelligent technician scheduling and conflict-free dispatch",
      "End-to-end work order lifecycle from intake to completion",
      "Multi-location mobile van and central stockroom inventory tracking",
      "Automated work order invoicing and payment reconciliation",
    ],
    // TODO: populate with real, verified roadmap copy when available — do not fabricate
    // roadmapNote: undefined,
    // TODO: populate with real, verified security/architecture copy when available — do not fabricate
    // securityNote: undefined,
    subdomain: "aforden.aformix.com",
    deploymentType: "Multi-tenant cloud platform",
    lifecycleStages: [
      {
        step: "01",
        title: "Intake & Triage",
        description:
          "Service request intake, equipment asset linkage, and priority classification.",
      },
      {
        step: "02",
        title: "Fleet Dispatch",
        description:
          "Conflict-free technician scheduling with live availability and territory routing.",
      },
      {
        step: "03",
        title: "Field Execution",
        description:
          "Mobile technician execution, active labor tracking, and van parts consumption.",
      },
      {
        step: "04",
        title: "Ledger Reconciliation",
        description:
          "Automated work order conversion to invoices and multi-method payment capture.",
      },
    ],
    capabilities: [
      {
        title: "Intelligent Scheduling & Dispatch",
        description:
          "Match job requirements to technician certifications, availability, and geographic service zones.",
        iconName: "Calendar",
      },
      {
        title: "End-to-End Work Order Engine",
        description:
          "Track interactions from customer estimate approval to on-site execution and payment.",
        iconName: "FileCheck",
      },
      {
        title: "Multi-Location Inventory Tracking",
        description:
          "Maintain continuous visibility into parts stock across vans and central warehouses.",
        iconName: "Package",
      },
      {
        title: "Invoicing & Payment Capture",
        description:
          "Automatic invoice calculation with tax engines and payment recording.",
        iconName: "CreditCard",
      },
    ],
    routingLinks: [
      {
        label: "Explore Live Demo",
        url: "https://aforden.aformix.com/demo",
        isExternal: true,
        primary: true,
      },
      {
        label: "View Features",
        url: "https://aforden.aformix.com/features",
        isExternal: true,
      },
      {
        label: "Pricing & Plans",
        url: "https://aforden.aformix.com/pricing",
        isExternal: true,
      },
      {
        label: "Visit aforden.aformix.com",
        url: "https://aforden.aformix.com",
        isExternal: true,
      },
    ],
  },
};

export const getAllProducts = (): Product[] => {
  return Object.values(productsData).sort((a, b) => a.order - b.order);
};

export const getProductBySlug = (slug: string): Product | undefined => {
  return productsData[slug];
};

export const getProductsByCategory = (category: ProductCategory): Product[] => {
  return getAllProducts().filter((product) => product.category === category);
};

export const getProductCategories = (): {
  id: ProductCategory;
  label: string;
  count: number;
}[] => {
  const all = getAllProducts();
  const categories: { id: ProductCategory; label: string }[] = [
    { id: "mobile-apps", label: "Mobile Apps" },
    { id: "software", label: "Software" },
    { id: "games", label: "Games" },
  ];

  return categories.map((cat) => ({
    ...cat,
    count: all.filter((p) => p.category === cat.id).length,
  }));
};
