"use client"

import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowRight01Icon,
  ComputerTerminal01Icon,
} from "@hugeicons/core-free-icons"

import CodeBlock from "@/components/CodeBlock"
import { HairlinePiece } from "@/components/hairline/HairlinePiece"
import { GlassButton } from "@/components/liquid-glass"
import { RadarBackdrop } from "@/components/not-found/RadarBackdrop"
import { Query } from "@/components/ui/hairline"
import { siteConfig } from "@/lib/site"
import { cn } from "@/lib/utils"

type NotFoundPageProps = {
  reportIssueHref?: string
  className?: string
}

export default function NotFoundPage({
  reportIssueHref = `mailto:${siteConfig.email}`,
  className,
}: NotFoundPageProps) {
  return (
    <div
      className={cn(
        "relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0A0A0A] px-6 py-16 font-sans text-white",
        className
      )}
    >
      <RadarBackdrop />

      <div className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        <HairlinePiece
          figure={Query}
          label="A question mark. This page does not exist."
          intensity={0.75}
          play
          tone="void"
          className="mb-8 max-w-[200px]"
        />
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
          This URL is not a page on the site. The work is on the homepage.
        </p>

        <div className="mt-10 w-full max-w-lg">
          <CodeBlock />
        </div>

        <div className="mt-10 flex w-full max-w-md flex-col items-stretch gap-3 sm:flex-row sm:justify-center sm:gap-4">
          <GlassButton
            asChild
            material="tinted"
            size="lg"
            className="bg-white text-black"
            icon={<HugeiconsIcon icon={ComputerTerminal01Icon} size={18} />}
          >
            <Link href="/">Back home</Link>
          </GlassButton>
          <GlassButton
            asChild
            size="lg"
            icon={<HugeiconsIcon icon={ArrowRight01Icon} size={18} />}
          >
            <a href={reportIssueHref}>Report Issue</a>
          </GlassButton>
        </div>
      </div>
    </div>
  )
}
