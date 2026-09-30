import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/kb",
                disallow: ["/workspace", "/api"],
            },
        ],
        sitemap: "https://www.aformix.com/sitemap.xml",
    };
}
