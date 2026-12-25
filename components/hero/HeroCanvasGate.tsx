"use client"

import dynamic from "next/dynamic"
import Image from "next/image"
import { useCallback, useState } from "react"

import { useSceneEnabled } from "@/components/scene/useSceneEnabled"
import { cn } from "@/lib/utils"

const Hero = dynamic(() => import("./Hero"), { ssr: false })

export function HeroCanvasGate() {
  const show = useSceneEnabled()
  const [ready, setReady] = useState(false)
  const markReady = useCallback(() => setReady(true), [])

  return (
    <div
      className="absolute inset-0 select-none"
      onPointerDown={(event) => {
        if (event.pointerType === "mouse") event.preventDefault()
      }}
    >
      <Image
        src="/desk-poster.webp"
        alt=""
        fill
        priority
        unoptimized
        sizes="(min-width: 1280px) 80rem, 100vw"
        className={cn(
          "pointer-events-none object-contain object-center transition-opacity duration-500",
          show && ready && "opacity-0"
        )}
      />
      {show ? <Hero onReady={markReady} /> : null}
    </div>
  )
}
