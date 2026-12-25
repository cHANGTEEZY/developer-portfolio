"use client"

import dynamic from "next/dynamic"
import { useRef } from "react"

import { SceneArtwork } from "@/components/scene/SceneArtwork"
import { siteConfig } from "@/lib/site"

const Terrain = dynamic(() => import("./Terrain"), { ssr: false })

export function Wordmark() {
  const stage = useRef<HTMLDivElement>(null)
  return (
    <div ref={stage} className="relative isolate mt-12 select-none sm:mt-16">
      <svg
        className="relative z-10 block w-full overflow-visible"
        viewBox="0 0 1200 202"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="signature" x1="0" y1="0" x2="0" y2="1">
            <stop offset="30%" stopColor="currentColor" />
            <stop offset="100%" stopColor="currentColor" stopOpacity=".48" />
          </linearGradient>
        </defs>
        <text
          x="-5"
          y="142"
          fontSize="180"
          fontWeight="680"
          letterSpacing="-.064em"
          textLength="1200"
          lengthAdjust="spacingAndGlyphs"
          fill="url(#signature)"
        >
          {siteConfig.name}
        </text>
      </svg>
      <div
        aria-hidden
        className="pointer-events-none relative -mt-[4.5%] h-[clamp(100px,15vw,215px)] mask-[linear-gradient(transparent,#000_35%,#000_80%,transparent)] opacity-65"
      >
        <SceneArtwork poster="terrain">
          <Terrain stage={stage} />
        </SceneArtwork>
      </div>
    </div>
  )
}
