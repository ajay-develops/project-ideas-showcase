import type { MetadataRoute } from "next";

import { getAllProjectIdeas } from "@/lib/project-ideas";
import { getSiteUrl } from "@/lib/site-branding";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const ideas = getAllProjectIdeas();

  return [
    {
      url: `${base}/`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    ...ideas.map((idea) => ({
      url: `${base}/ideas/${idea.slug}`,
      lastModified: idea.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
