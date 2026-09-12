import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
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
};

export default nextConfig;