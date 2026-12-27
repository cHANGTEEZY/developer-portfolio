import type { Metadata } from "next"

/**
 * Canonical site URL for metadata, sitemap, and structured data.
 * Set NEXT_PUBLIC_SITE_URL in production (e.g. https://yoursite.com).
 * On Vercel, VERCEL_URL is used as a fallback when the env var is unset.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "")
  if (explicit) return explicit
  const vercel = process.env.VERCEL_URL?.replace(/\/$/, "")
  if (vercel) return vercel.startsWith("http") ? vercel : `https://${vercel}`
  return "http://localhost:3000"
}

export const siteConfig = {
  name: "Sushank Gurung",
  title: "Sushank Gurung | Software Engineer",
  jobTitle: "Software Engineer",
  email: "sushankgurung2002@gmail.com",
  /** Nepal mobile number, as dialed locally. */
  phone: "9841957899",
  phoneE164: "+9779841957899",
  whatsappUrl: "https://wa.me/9779841957899",
  githubUrl: "https://github.com/cHANGTEEZY",
  linkedinUrl: "https://www.linkedin.com/in/sushank-gurung/",
  description:
    "I build web and mobile apps in Kathmandu, Nepal. Explore my work on offline tools for property valuers and a community app for Nepalis in Australia.",
  knowsAbout: [
    "React",
    "Next.js",
    "React Native",
    "Expo",
    "TypeScript",
    "Node.js",
    "Hono",
    "Bun",
    "PostgreSQL",
    "PostGIS",
    "Docker",
  ],
  twitterHandle: "@SushankGurung",
  sameAs: [
    "https://github.com/cHANGTEEZY",
    "https://www.linkedin.com/in/sushank-gurung/",
    "https://x.com/SushankGurung",
  ],
  avatar: "/sushank-gurung.webp",
  defaultOgImage: "/og/sushank-gurung.jpg",
} as const

/** Keep each page's canonical URL and share cards in sync. */
export function pageMetadata({
  path,
  title,
  description,
  image = siteConfig.defaultOgImage,
  alt = siteConfig.title,
  type = "website",
}: {
  path: string
  title: string
  description: string
  image?: string
  alt?: string
  type?: "website" | "article"
}): Metadata {
  const url = new URL(path, getSiteUrl()).href
  const card = { url: image, width: 1200, height: 630, alt }
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      locale: "en_US",
      url,
      siteName: siteConfig.name,
      title,
      description,
      images: [card],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: siteConfig.twitterHandle,
      images: [card],
    },
  }
}

/** Only the home page describes the site and serves as the author's profile. */
export function siteJsonLd() {
  const url = `${getSiteUrl()}/`
  const personUrl = `${url}#person`
  const websiteUrl = `${url}#website`
  const imageUrl = new URL(siteConfig.avatar, url).href

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personUrl,
        name: siteConfig.name,
        alternateName: "cHANGTEEZY",
        email: siteConfig.email,
        jobTitle: siteConfig.jobTitle,
        description: siteConfig.description,
        url,
        image: imageUrl,
        knowsAbout: [...siteConfig.knowsAbout],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Kathmandu",
          addressCountry: "NP",
        },
        sameAs: [...siteConfig.sameAs],
      },
      {
        "@type": "WebSite",
        "@id": websiteUrl,
        url,
        name: siteConfig.name,
        alternateName: [`${siteConfig.name} Portfolio`, new URL(url).hostname],
        publisher: { "@id": personUrl },
      },
      {
        "@type": "ProfilePage",
        "@id": `${url}#profile`,
        url,
        name: siteConfig.title,
        description: siteConfig.description,
        isPartOf: { "@id": websiteUrl },
        mainEntity: { "@id": personUrl },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: imageUrl,
          width: 256,
          height: 256,
        },
      },
    ],
  }
}
