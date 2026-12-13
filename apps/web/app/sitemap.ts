import type { MetadataRoute } from "next";
import { catalogMeta } from "./catalog-meta";
import { SITE_URL } from "./site";

const DOC_ROUTES = [
  "/docs",
  "/docs/loaders",
  "/docs/ai-patterns",
  "/docs/styling",
  "/docs/accessibility",
  "/docs/api",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...DOC_ROUTES.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: path === "/docs" ? 0.9 : 0.8,
    })),
    ...catalogMeta.map((item) => ({
      url: `${SITE_URL}/loaders/${item.id}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];
}
