import type { StaticImageData } from "next/image"

import cta from "@/public/logos/cta.webp"
import hearttohelp from "@/public/logos/hearttohelp.png"
import mdesk from "@/public/logos/mdesk.png"
import mrvaluator from "@/public/logos/m.png"
import oripari from "@/public/logos/Oripari.png"

export type ProjectLink = {
  label: string
  href: string
}

export type Project = {
  slug: string
  title: string
  summary: string
  role: string
  problem: string
  stack: string[]
  decisions: string[]
  /** Box labels for the architecture diagram. Omitted when the architecture was not described. */
  diagram?: string[]
  links: ProjectLink[]
  image?: StaticImageData
  compact?: boolean
}

// TODO: Play Store URL for Mr. Valuator.
// TODO: GitHub repo and live URL for the Mr. Valuator web dashboard.
// TODO: Web framework for the Mr. Valuator dashboard was not specified.
// TODO: What I'd improve on Mr. Valuator was not specified.
// TODO: Play Store URL and GitHub repo for Oripari.
// TODO: Live URL for TrailNav Nepal.
// TODO: What I'd improve on TrailNav was not specified.
// TODO: MDESK stack beyond the React dashboard and the institute-management SaaS.
// TODO: What I'd improve on MDESK was not specified.
// TODO: ReceiptRival app repo, live URL, and store links.
// TODO: What I'd improve on ReceiptRival was not specified.
// TODO: Clinical Talent stack beyond the site and dashboard.
// TODO: Heart to Help stack. The brief only gives the live URL.
// TODO: What I'd improve on Clinical Talent and Heart to Help was not specified.

export const projects: Project[] = [
  {
    slug: "mr-valuator",
    title: "Mr. Valuator",
    summary:
      "Freelance web dashboard, freelancer portal, and Expo field app for site capture.",
    role: "Freelance. I built the web dashboard, the freelancer portal, and the Expo field app.",
    problem:
      "Valuers need a dashboard and a freelancer portal, plus a field app that can capture a site on a map and keep working when the connection drops.",
    stack: [
      "Expo",
      "MapLibre",
      "SQLite",
      "Role-based access",
      "Photo and PDF export",
    ],
    decisions: [
      "The dashboard and freelancer portal use role-based access.",
      "Report export covers 100+ bank-specific formats.",
      "The Expo field app captures sites on a map with MapLibre, through multi-step forms, with photo and PDF export.",
      "The field app is offline-first and syncs with SQLite.",
    ],
    diagram: [
      "Web dashboard",
      "Freelancer portal",
      "Expo field app",
      "SQLite sync",
    ],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/np/app/mr-valuator/id6761289671",
      },
    ],
    image: mrvaluator,
  },
  {
    slug: "trailnav-nepal",
    title: "TrailNav Nepal",
    summary:
      "Expo app and Hono API for geospatial trail data, built with parallel coding agents.",
    role: "I wrote a 550-line architecture and agent playbook, split the work into parallel agent waves with shared guardrails, and reviewed and tested every agent's output. Built with Claude Code and Cursor.",
    problem:
      "An Expo app and a Hono API for trail data in Nepal, with geospatial queries, GPX import, and offline sync.",
    stack: [
      "Expo",
      "Hono",
      "PostGIS",
      "Cloudflare R2",
      "GPX",
      "AGENTS.md",
      "CLAUDE.md",
    ],
    decisions: [
      "PostGIS runs the geospatial queries. A GPX pipeline brings trail files in.",
      "The API uses role-based access, rate limiting, and R2 uploads.",
      "Offline outbox sync goes through POST /sync/batch: up to 100 items, deduplicated by clientEventId, with a per-item result of accepted, duplicate, conflict, or rejected.",
      "Delta pulls use GET /sync/pull?since=.",
      "AGENTS.md and CLAUDE.md hold the shared rules. I reviewed and tested every agent's output.",
    ],
    diagram: ["Expo app", "Hono API", "PostGIS", "R2 uploads"],
    links: [
      {
        label: "App repo",
        href: "https://github.com/cHANGTEEZY/trailnav-nepal",
      },
      {
        label: "API repo",
        href: "https://github.com/cHANGTEEZY/trailnav-api",
      },
    ],
  },
  {
    slug: "oripari",
    title: "Oripari",
    summary:
      "React Native and Firebase community app for Nepalis in Australia, shipped to both stores.",
    role: "Web & Mobile Developer at Probits. I built Oripari and shipped it to Google Play and the App Store.",
    problem: "A community app for Nepalis in Australia.",
    stack: ["React Native", "Firebase"],
    decisions: [
      "React Native on the client, Firebase behind it.",
      "Shipped to Google Play and the App Store. No download numbers.",
    ],
    diagram: ["React Native app", "Firebase"],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/np/app/oripari/id6737851096",
      },
    ],
    image: oripari,
  },
  {
    slug: "mdesk",
    title: "MDESK",
    summary:
      "Institute-management SaaS for education consultancies, with a reusable React dashboard.",
    role: "Frontend / Full-Stack Developer at Margintop Solutions.",
    problem:
      "Education consultancies need an institute-management product. MDESK is that SaaS, with a reusable React dashboard system.",
    stack: ["React"],
    decisions: [
      "A reusable React dashboard system sits under the product.",
      "The live site is mdesk.margintopsolutions.com.np.",
    ],
    links: [
      {
        label: "Live site",
        href: "https://mdesk.margintopsolutions.com.np/",
      },
    ],
    image: mdesk,
    compact: true,
  },
  {
    slug: "receipt-rival",
    title: "ReceiptRival",
    summary:
      "Expo and Convex bill-splitting app with real-time data, plus a Hono API.",
    role: "I built the Expo app on Convex and a separate Hono API.",
    problem: "A bill-splitting app with real-time data.",
    stack: ["Expo", "Convex", "Hono"],
    decisions: [
      "Convex holds the real-time data for the Expo app.",
      "A Hono API sits alongside it.",
    ],
    diagram: ["Expo app", "Convex", "Hono API"],
    links: [
      {
        label: "API repo",
        href: "https://github.com/cHANGTEEZY/receipt-rival-api",
      },
    ],
  },
  {
    slug: "clinical-talent",
    title: "Clinical Talent Australia",
    summary: "Site and dashboard, built at Margintop Solutions.",
    role: "Frontend / Full-Stack Developer at Margintop Solutions. I built the site and the dashboard.",
    problem: "A site and dashboard for Clinical Talent Australia.",
    stack: [],
    decisions: ["The live site is clinicaltalent.com.au."],
    links: [
      {
        label: "Live site",
        href: "https://clinicaltalent.com.au/en",
      },
    ],
    image: cta,
    compact: true,
  },
  {
    slug: "heart-to-help",
    title: "Heart to Help",
    summary: "A freelance project.",
    role: "Freelance.",
    problem: "A freelance project, live at hearttohelp.com.au.",
    stack: [],
    decisions: [],
    links: [
      {
        label: "Live site",
        href: "https://hearttohelp.com.au/",
      },
    ],
    image: hearttohelp,
    compact: true,
  },
]

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}
