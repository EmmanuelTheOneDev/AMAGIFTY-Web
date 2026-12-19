import type { MetadataRoute } from "next";
import { localPortfolio } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/experience",
    "/event-coverage",
    "/social-media-management",
    "/portfolio",
    "/studio",
    "/about",
    "/contact",
    "/book-event",
    "/request-social-media-quote",
    "/privacy",
    ...localPortfolio.map((item) => `/portfolio/${item.slug}`),
  ];

  const now = new Date();
  return routes.map((route) => ({
    url: `${site.url}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/portfolio" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/experience" ? 0.9 : 0.7,
  }));
}
