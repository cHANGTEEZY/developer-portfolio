"use client"

import dynamic from "next/dynamic"
import Image from "next/image"
import { useCallback, useEffect, useState } from "react"

import { cn } from "@/lib/utils"

const Hero = dynamic(() => import("./Hero"), { ssr: false })

export function HeroCanvasGate() {
  const [show, setShow] = useState(false)
  const [ready, setReady] = useState(false)
  const markReady = useCallback(() => setReady(true), [])

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (motion.matches) return

    let cancelled = false
    const start = () => {
      if (cancelled) return
      cancelled = true
      setShow(true)
      window.removeEventListener("pointerdown", start)
      window.removeEventListener("keydown", start)
      window.removeEventListener("scroll", start)
    }
    // The desk bundle is large. The still is enough for the first view.
    // A gesture starts the scene sooner. The timer covers a visitor who only reads.
    window.addEventListener("pointerdown", start, { once: true })
    window.addEventListener("keydown", start, { once: true })
    const idle = window.setTimeout(start, 25000)
    return () => {
      cancelled = true
      window.clearTimeout(idle)
      window.removeEventListener("pointerdown", start)
      window.removeEventListener("keydown", start)
    }
  }, [])

  return (
    <div className="absolute inset-0">
      <Image
        src="/desk-poster.webp"
        alt=""
        fill
        priority
        unoptimized
        sizes="(min-width: 1280px) 80rem, 100vw"
        className={cn(
          "pointer-events-none object-contain object-center transition-opacity duration-500",
          ready && "opacity-0"
        )}
      />
      {show ? <Hero onReady={markReady} /> : null}
    </div>
  )
}
