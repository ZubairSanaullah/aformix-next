import { Product, ProductCategory } from "@/types/product";

export const productsData: Record<string, Product> = {
  aforden: {
    id: "aforden",
    name: "Aforden",
    slug: "aforden",
    category: "software",
    status: "beta",
    statusLabel: "Private Beta",
    tagline: "Field service management software, in private beta.",
    summary:
      "Web-based field service management software in private beta. Most functionality is still under development.",
    description:
      "Aforden is Aformix's web-based field service management software, currently in private beta and under active development. Access is through a web browser.",
    iconName: "Layers",
    logo: "/products/aforden.png",
    route: "/products/aforden",
    externalUrl: "https://aforden.aformix.com",
    featured: true,
    order: 1,
    seo: {
      title: "Aforden | Field Service Management Software | Aformix",
      description:
        "Aforden is Aformix's web-based field service management software, currently in private beta and under active development. Access is through a web browser.",
      keywords: [
        "Aforden",
        "Field Service Management Software",
        "Aformix",
      ],
    },
    highlights: [
      "Web-based and accessible in a browser",
      "Currently in private beta",
      "Planned: scheduling, dispatch, work orders, invoicing, inventory, and technician workflows",
    ],
    subdomain: "aforden.aformix.com",
    platform: "Web (browser-based, responsive)",
    capabilities: [
      {
        name: "Scheduling",
        title: "Scheduling",
        description: "Plan and organize field service appointments.",
        availability: "planned",
        iconName: "Calendar",
      },
      {
        name: "Dispatch",
        title: "Dispatch",
        description: "Assign work to technicians.",
        availability: "planned",
        iconName: "Send",
      },
      {
        name: "Work orders",
        title: "Work orders",
        description: "Create and track work orders.",
        availability: "planned",
        iconName: "FileCheck",
      },
      {
        name: "Invoicing",
        title: "Invoicing",
        description: "Invoice completed work.",
        availability: "planned",
        iconName: "CreditCard",
      },
      {
        name: "Inventory",
        title: "Inventory",
        description: "Track parts and stock.",
        availability: "planned",
        iconName: "Package",
      },
      {
        name: "Technician workflows",
        title: "Technician workflows",
        description: "Technician-facing workflows in a responsive web interface.",
        availability: "planned",
        iconName: "Wrench",
      },
    ],
    routingLinks: [
      {
        label: "Visit aforden.aformix.com (private beta)",
        url: "https://aforden.aformix.com",
        isExternal: true,
        primary: true,
      },
    ],
  },
  nymbo: {
    id: "nymbo",
    name: "NYMBO",
    slug: "nymbo",
    category: "mobile-apps",
    status: "in-development",
    statusLabel: "In Development",
    tagline: "Your household, in sync.",
    summary:
      "Family organizer app for Android, currently in development. Planned to help households coordinate routines and commitments.",
    description:
      "NYMBO is a family organizer app for Android, currently in development. Your household, in sync.",
    iconName: "Smartphone",
    logo: "/products/nymbo.png",
    conceptImage: "/products/Elia-1.png",
    route: "/products/nymbo",
    featured: true,
    order: 2,
    seo: {
      title: "NYMBO | Family Organizer App | Aformix",
      description:
        "NYMBO is a family organizer app for Android, currently in development. Your household, in sync.",
      keywords: [
        "Family Organizer App",
        "Household Organizer App",
        "Household Management App",
      ],
    },
    highlights: [
      "Android app, currently in development",
      "Planned: shared household routines and commitments",
      "Planned: reminders and scheduling",
    ],
    platforms: ["Android"],
    capabilities: [
      {
        name: "Recurring Commitment Tracking",
        title: "Recurring Commitment Tracking",
        description:
          "Track routines, chores, and household agreements in one focused place.",
        availability: "planned",
        iconName: "CheckCircle2",
      },
      {
        name: "Family & Co-Living Coordination",
        title: "Family & Co-Living Coordination",
        description:
          "Shared visibility across household members without clutter or redundant notifications.",
        availability: "planned",
        iconName: "Users",
      },
      {
        name: "Household Scheduling",
        title: "Household Scheduling",
        description:
          "Structured tracking for domestic commitments from pending to resolved.",
        availability: "planned",
        iconName: "Calendar",
      },
    ],
    appInfo: {
      platformTarget: "Android",
      accessType: "Development only",
      status: "In development",
      availability: "Not yet available",
    },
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
