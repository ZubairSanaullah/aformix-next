import type { NextConfig } from "next";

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
    ];
  },
  async headers() {
    return [
      {
        source: "/downloads/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
    ];
  },
};

export default nextConfig;