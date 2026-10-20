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
    statusLabel: "Coming Soon · 28 Oct",
    tagline: "Your household, in sync.",
    summary:
      "Household commitments app for Android launching October 2026. Bringing together recurring bills, renewals, important dates, and shared routines.",
    description:
      "NYMBO brings together recurring bills, renewals, important dates, shared tasks, and household coordination in one calm, dependable place. Private beta Monday, 26 October 2026. Public launch Wednesday, 28 October 2026.",
    iconName: "Smartphone",
    logo: "/products/nymbo.png",
    conceptImage: "/products/Elia-1.png",
    route: "/products/nymbo",
    featured: true,
    order: 2,
    seo: {
      title: "NYMBO | Household Commitments App for Android | Aformix",
      description:
        "NYMBO brings together recurring bills, renewals, important dates, shared tasks, and household coordination in one calm, dependable place. Android launch 28 October 2026.",
      keywords: [
        "NYMBO",
        "Household Commitments App",
        "Household Organizer App",
        "Recurring Commitments App",
        "Android Household App",
        "Aformix",
      ],
    },
    highlights: [
      "Android app launching 28 October 2026 (Private beta 26 October)",
      "Recurring bills, renewals, and domestic commitments in sync",
      "Shared household visibility without noisy group chats or clutter",
    ],
    platforms: ["Android"],
    capabilities: [
      {
        name: "Recurring Commitments & Renewals",
        title: "Recurring Commitments & Renewals",
        description:
          "Keep bills, insurance renewals, maintenance cycles, and recurring domestic obligations visible and accountable before deadlines arrive.",
        availability: "planned",
        iconName: "CheckCircle2",
      },
      {
        name: "Household Coordination & Shared Visibility",
        title: "Household Coordination & Shared Visibility",
        description:
          "Give household members a calm, shared view of what needs doing, who is taking care of it, and when it's resolved.",
        availability: "planned",
        iconName: "Users",
      },
      {
        name: "Important Dates & Domestic Routines",
        title: "Important Dates & Domestic Routines",
        description:
          "Structured tracking for household routines, service visits, and domestic commitments from pending to done.",
        availability: "planned",
        iconName: "Calendar",
      },
    ],
    appInfo: {
      platformTarget: "Android",
      accessType: "Private Beta 26 Oct · Public Launch 28 Oct",
      status: "Coming Soon",
      availability: "Launching 28 October 2026",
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
