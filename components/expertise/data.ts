export type Skill = {
  name: string
  learning?: boolean
}

export type SkillGroup = {
  name: string
  items: Skill[]
}

// TODO: Confirm with a real example before putting these back on the page:
// Objective-C, Swift, Java, Kotlin native modules, brownfield integrations,
// AR, Web3, Apple Wallet, Google Wallet, in-app purchases, subscriptions,
// custom SDKs, AWS.

export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: "Languages",
    items: [
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "SQL" },
      { name: "Go", learning: true },
    ],
  },
  {
    name: "Frontend",
    items: [
      { name: "React" },
      { name: "Next.js" },
      { name: "TanStack Query" },
      { name: "Tailwind" },
      { name: "shadcn/ui" },
      { name: "Zustand" },
      { name: "React Hook Form" },
      { name: "Zod" },
    ],
  },
  {
    name: "Mobile",
    items: [
      { name: "React Native" },
      { name: "Expo" },
      { name: "Expo Router" },
      { name: "EAS" },
      { name: "SQLite" },
      { name: "MapLibre" },
      { name: "Push notifications" },
      { name: "Offline sync" },
    ],
  },
  {
    name: "Backend",
    items: [
      { name: "Node.js" },
      { name: "Hono" },
      { name: "Bun" },
      { name: "REST" },
      { name: "OpenAPI" },
      { name: "Better Auth / JWT" },
      { name: "Drizzle" },
    ],
  },
  {
    name: "Data",
    items: [
      { name: "PostgreSQL" },
      { name: "PostGIS" },
      { name: "Supabase" },
      { name: "Firebase" },
      { name: "Convex" },
    ],
  },
  {
    name: "DevOps",
    items: [
      { name: "Docker" },
      { name: "Dokploy" },
      { name: "Cloudflare Workers / R2" },
      { name: "Vercel" },
      { name: "GitHub" },
    ],
  },
  {
    name: "AI-assisted development",
    items: [
      { name: "Claude Code" },
      { name: "Cursor" },
      { name: "AGENTS.md" },
      { name: "Agent skills" },
      { name: "RAG", learning: true },
    ],
  },
]
