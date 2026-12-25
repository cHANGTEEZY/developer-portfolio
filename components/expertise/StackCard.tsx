"use client"

import { ArrowUpRight, Container, Database, Plug } from "lucide-react"
import dynamic from "next/dynamic"
import Link from "next/link"
import { useRef, useState } from "react"

import { GlassButton } from "@/components/liquid-glass"
import {
  ExpoLogo,
  HonoLogo,
  NextLogo,
  PostgresLogo,
  ReactLogo,
} from "@/components/services/TechStackLogos"
import { SceneArtwork } from "@/components/scene/SceneArtwork"
import { cn } from "@/lib/utils"

const StackScene = dynamic(() => import("./StackScene"), { ssr: false })

const stacks = {
  mobile: {
    title: "Mobile",
    tools: [
      {
        name: "React Native",
        Icon: ReactLogo,
        story:
          "I built a community app for Nepalis in Australia and released it on iOS and Android.",
        project: "Oripari",
        slug: "oripari",
      },
      {
        name: "Expo",
        Icon: ExpoLogo,
        story:
          "Valuers can mark a site on a map, take photos and finish a report offline.",
        project: "Mr. Valuator",
        slug: "mr-valuator",
      },
      {
        name: "SQLite",
        Icon: Database,
        story:
          "I save drafts on the phone so valuers can resume a site visit after a restart.",
        project: "Mr. Valuator",
        slug: "mr-valuator",
      },
    ],
  },
  web: {
    title: "Web",
    tools: [
      {
        name: "React",
        Icon: ReactLogo,
        story:
          "I built reusable dashboard screens for admissions, attendance and fees.",
        project: "MDESK",
        slug: "mdesk",
      },
      {
        name: "Next.js",
        Icon: NextLogo,
        story:
          "I built a healthcare staffing site with language-specific routes.",
        project: "Clinical Talent",
        slug: "clinical-talent",
      },
      {
        name: "REST",
        Icon: Plug,
        story: "I connected student records and class lists to the same API.",
        project: "MDESK",
        slug: "mdesk",
      },
    ],
  },
  backend: {
    title: "Backend",
    tools: [
      {
        name: "Hono",
        Icon: HonoLogo,
        story:
          "I built an API that syncs receipts without duplicating payments.",
        project: "ReceiptRival",
        slug: "receipt-rival",
      },
      {
        name: "PostgreSQL",
        Icon: PostgresLogo,
        story:
          "I used PostGIS to find water sources near a trekker’s location.",
        project: "TrailNav Nepal",
        slug: "trailnav-nepal",
      },
      {
        name: "Docker",
        Icon: Container,
        story: "I packaged the trail API and PostGIS for local testing.",
        project: "TrailNav Nepal",
        slug: "trailnav-nepal",
      },
    ],
  },
}

export type StackKind = keyof typeof stacks

export function StackCard({ kind }: { kind: StackKind }) {
  const card = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const { title, tools } = stacks[kind]
  const tool = tools[active]
  const mobile = kind === "mobile"

  return (
    <article
      ref={card}
      className={cn(
        "relative isolate flex flex-col overflow-hidden rounded-2xl border border-border bg-background p-5 font-sans max-[400px]:px-4 sm:p-6",
        mobile && "min-[900px]:row-span-2"
      )}
    >
      <div
        aria-hidden
        className={cn(
          "pointer-events-none -z-10",
          mobile
            ? "relative -mx-5 -mt-5 mb-3 h-64 grow sm:-mx-6 sm:-mt-6 sm:h-72"
            : "absolute top-0 right-0 h-[76%] w-[44%]"
        )}
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] mask-[radial-gradient(ellipse_at_center,black_5%,transparent_75%)] bg-size-[26px_26px] bg-center" />
        <SceneArtwork poster={kind}>
          <StackScene kind={kind} card={card} active={active} />
        </SceneArtwork>
      </div>
      <div className={cn("flex grow-0 flex-col", !mobile && "w-[60%]")}>
        <h3 className="font-maru text-xl font-bold tracking-tight sm:text-2xl">
          {title}
        </h3>
        <div aria-live="polite" aria-atomic="true">
          <p
            className={cn(
              "mt-2 text-sm leading-[1.5] text-muted-foreground",
              mobile ? "min-h-[4.5em] sm:min-h-[3em]" : "min-h-[4.5em]"
            )}
          >
            {tool.story}
          </p>
          <Link
            href={`/projects/${tool.slug}`}
            className="mt-2 inline-flex items-center gap-1 rounded-sm font-mono text-xs font-medium hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            {tool.project} <ArrowUpRight size={14} aria-hidden />
          </Link>
        </div>
      </div>
      <fieldset
        aria-label={title + " tools"}
        className="mt-auto flex flex-wrap gap-2 pt-5"
      >
        {tools.map(({ name, Icon }, index) => (
          <GlassButton
            key={name}
            size="sm"
            icon={<Icon />}
            iconPosition="start"
            aria-pressed={index === active}
            material={index === active ? "tinted" : "clear"}
            className={cn(
              "h-9! px-3! font-medium! max-[400px]:px-2.5! max-[400px]:text-xs!",
              index === active && "bg-[#0065df] text-white"
            )}
            onClick={() => setActive(index)}
          >
            {name}
          </GlassButton>
        ))}
      </fieldset>
    </article>
  )
}
