import type { MetadataRoute } from "next"

import { projects } from "@/lib/projects"
import { getSiteUrl, siteConfig } from "@/lib/site"

const lastModified = new Date("2026-12-27")

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl()
  return [
    { url: `${base}/`, lastModified, images: [`${base}${siteConfig.avatar}`] },
    {
      url: `${base}/projects`,
      lastModified,
      images: [`${base}/og/projects.png`],
    },
    ...projects.map((project) => ({
      url: `${base}/projects/${project.slug}`,
      lastModified,
      images: [`${base}/og/${project.slug}.png`],
    })),
  ]
}
