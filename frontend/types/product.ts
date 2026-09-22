export type ProductCategory = "mobile-apps" | "software" | "games";

export type ProductStatus =
  | "in-development"
  | "available"
  | "beta"
  | "archived";

export interface ProductSEO {
  title: string;
  description: string;
  keywords: string[];
}

export interface BaseProduct {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  status: ProductStatus;
  statusLabel?: string;
  tagline: string;
  summary: string;
  description: string;
  iconName: string;
  route: string;
  externalUrl?: string;
  featured: boolean;
  order: number;
  seo: ProductSEO;
  highlights: string[];
  roadmapNote?: string;
  securityNote?: string;
}

export interface MobileAppProduct extends BaseProduct {
  category: "mobile-apps";
  platforms: ("iOS" | "Android")[];
  capabilities: {
    title: string;
    description: string;
    iconName?: string;
  }[];
  appInfo?: {
    platformTarget?: string;
    accessType?: string;
  };
}

export interface SoftwareProduct extends BaseProduct {
  category: "software";
  subdomain?: string;
  deploymentType?: string;
  capabilities: {
    title: string;
    description: string;
    iconName?: string;
  }[];
  lifecycleStages?: {
    step: string;
    title: string;
    description: string;
  }[];
  routingLinks: {
    label: string;
    url: string;
    isExternal?: boolean;
    primary?: boolean;
  }[];
}

export type Product = MobileAppProduct | SoftwareProduct;
