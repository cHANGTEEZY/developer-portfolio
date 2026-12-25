"use client"

import Image from "next/image"
import { type ReactNode } from "react"

import { LazyMount } from "@/components/shell"
import { cn } from "@/lib/utils"
import { useSceneEnabled } from "./useSceneEnabled"

type ArtworkProps = {
  poster: string
  children: ReactNode
}

export function SceneArtwork({ poster, children }: ArtworkProps) {
  const enabled = useSceneEnabled()
  return (
    <div className="absolute inset-0 has-[[data-painted]]:[&>img]:hidden">
      <Image
        src={`/stack/${poster}.webp`}
        unoptimized
        fill
        alt=""
        className={cn(poster !== "terrain" && "object-contain")}
      />
      {enabled && (
        <LazyMount
          once={false}
          rootMargin="320px"
          className="h-full"
          fallback={null}
        >
          {children}
        </LazyMount>
      )}
    </div>
  )
}
