import type { NextConfig } from "next";

const REDIRECT_301_SLUGS = [
  "custom-development",
  "full-stack-solutions",
  "saas-development",
  "mobile-app-development",
  "ui-ux-design",
  "mern-stack-development",
  "web-application-development",
  "wordpress-development",
  "seo",
  "portfolio-websites",
] as const;
const GONE_410_SLUGS = [
  "crm-development",
  "erp-solutions",
  "e-commerce-development",
  "hospital-management-systems",
] as const;

const nextConfig: NextConfig = {
  compress: true,
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "react-icons",
      "@icons-pack/react-simple-icons",
      "date-fns",
      "framer-motion",
      "recharts",
    ],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.simpleicons.org",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "mtigyvdozzacbyzldcoe.supabase.co",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/workspace/notes",
        destination: "/workspace/crm/notes",
        permanent: true,
      },
      {
        source: "/workspace/notes/:id/edit",
        destination: "/workspace/crm/notes/:id/edit",
        permanent: true,
      },
      ...REDIRECT_301_SLUGS.map((slug) => ({
        source: `/services/${slug}`,
        destination: "/services",
        statusCode: 301 as const,
      })),
      { source: "/pricing/:path*", destination: "/services", statusCode: 301 as const },
      { source: "/downloads", destination: "/resources", statusCode: 301 as const },
      { source: "/products/nymbo", destination: "/nymbo", statusCode: 301 as const },
      { source: "/nymbo/beta", destination: "/nymbo", statusCode: 301 as const },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: GONE_410_SLUGS.map((slug) => ({
        source: `/services/${slug}`,
        destination: "/gone",
      })),
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [
      {
        source: "/downloads/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex",
          },
        ],
      },
    ];
  },
};

export default nextConfig;