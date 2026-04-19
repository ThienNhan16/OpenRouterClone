import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://openroute.local";
const publishedAt = new Date("2026-04-17T00:00:00.000Z");

const routes = [
  "",
  "/models",
  "/pricing",
  "/enterprise",
  "/docs",
  "/announcements",
  "/apps",
  "/rankings",
  "/chat",
  "/login",
  "/signup",
  "/providers",
  "/about",
  "/careers",
  "/support",
  "/privacy",
  "/terms",
  "/sdk",
  "/compare",
  "/labs",
  "/data",
  "/state-of-ai",
  "/works-with-openroute"
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${siteUrl}${path || "/"}`,
    lastModified: publishedAt,
    changeFrequency: path === "" ? "daily" : "weekly",
    priority: path === "" ? 1 : path.startsWith("/models") || path.startsWith("/pricing") ? 0.8 : 0.6
  }));
}
