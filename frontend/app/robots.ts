import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: "*",
                disallow: ["/workspace", "/api", "/downloads/"],
            },
        ],
        sitemap: "https://www.aformix.com/sitemap.xml",
    };
}
