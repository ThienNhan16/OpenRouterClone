import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://openroute.local";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/models", "/pricing", "/enterprise", "/docs", "/announcements", "/rankings", "/apps", "/chat"],
        disallow: ["/dashboard/", "/login", "/signup"]
      }
    ],
    sitemap: `${siteUrl}/sitemap.xml`
  };
}
