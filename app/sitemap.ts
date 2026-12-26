import type { MetadataRoute } from "next"

import { projects } from "@/lib/projects"
import { getSiteUrl } from "@/lib/site"

const LAST_UPDATED = new Date("2026-12-26")

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl()
  const lastModified = LAST_UPDATED

  return [
    { url: base, lastModified, changeFrequency: "monthly", priority: 1 },
    ...projects.map((project) => ({
      url: `${base}/projects/${project.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: project.compact ? 0.6 : 0.8,
    })),
  ]
}
