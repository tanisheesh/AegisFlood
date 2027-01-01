import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  // /api-docs loads its text from the OpenAPI file, so crawlers need access to it.
  const allowed = ["/", "/api/openapi.json"];
  const disallowed = ["/api/"];

  return {
    rules: [
      {
        userAgent: "*",
        allow: allowed,
        disallow: disallowed,
      },
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "PerplexityBot",
          "Google-Extended",
        ],
        allow: allowed,
        disallow: disallowed,
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
