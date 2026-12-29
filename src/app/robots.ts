import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    const baseUrl = "https://mamadd.com";

    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                // Never block /_next/: Google needs the styling and scripts there to see the pages as visitors do.
                disallow: ["/admin", "/api/"],
            },
        ],
        sitemap: `${baseUrl}/sitemap.xml`,
        host: "mamadd.com", // Host must be a domain name, not a full URL
    };
}
