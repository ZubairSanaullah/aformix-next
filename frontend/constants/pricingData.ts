export interface EngagementPath {
  id: string;
  title: string;
  description: string;
  features: string[];
  cta: string;
  href: string;
  recommended?: boolean;
}

export const engagementPaths: EngagementPath[] = [
  {
    id: "build",
    title: "BUILD",
    description: "For turning an idea into a working digital product.",
    features: [
      "Product strategy & architecture",
      "Custom UI/UX",
      "Frontend development",
      "Backend development",
      "Database & authentication",
      "Deployment & launch",
    ],
    cta: "Discuss a Build",
    href: "/contact?plan=build",
    recommended: false,
  },
  {
    id: "rebuild",
    title: "REBUILD",
    description: "For businesses and products that need a better version of what already exists.",
    features: [
      "UX/UI redesign",
      "Modern frontend rebuild",
      "Existing-system integration",
      "CMS / ecommerce",
      "Performance optimization",
      "Migration & deployment",
    ],
    cta: "Discuss a Rebuild",
    href: "/contact?plan=rebuild",
    recommended: true,
  },
  {
    id: "scale",
    title: "SCALE",
    description: "For teams with software already in motion that need engineering capacity.",
    features: [
      "New feature development",
      "API & third-party integrations",
      "Backend engineering",
      "Database improvements",
      "Technical refinement",
      "Ongoing engineering support",
    ],
    cta: "Discuss Engineering",
    href: "/contact?plan=scale",
    recommended: false,
  },
];
