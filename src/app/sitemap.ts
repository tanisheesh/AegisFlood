import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-config";

const STATIC_ROUTES: Array<{
  path: string;
  lastModified: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", lastModified: "2026-11-30", changeFrequency: "weekly", priority: 1.0 },
  { path: "/playground", lastModified: "2026-11-30", changeFrequency: "weekly", priority: 0.9 },
  { path: "/network", lastModified: "2026-11-30", changeFrequency: "monthly", priority: 0.8 },
  { path: "/how-it-works", lastModified: "2026-11-30", changeFrequency: "monthly", priority: 0.8 },
  { path: "/api-docs", lastModified: "2026-11-30", changeFrequency: "monthly", priority: 0.6 },
  { path: "/privacy", lastModified: "2026-11-30", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", lastModified: "2026-11-30", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  return STATIC_ROUTES.map((route) => ({
    url: `${siteUrl}${route.path === "/" ? "" : route.path}`,
    lastModified: new Date(route.lastModified),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
