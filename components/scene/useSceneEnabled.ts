"use client"

import { useEffect, useState } from "react"

let webglAvailable: boolean | undefined

function hasWebGL() {
  if (webglAvailable === undefined) {
    const gl = document.createElement("canvas").getContext("webgl2")
    webglAvailable = !!gl
    gl?.getExtension("WEBGL_lose_context")?.loseContext()
  }
  return webglAvailable
}

export function useSceneEnabled() {
  const [enabled, setEnabled] = useState(false)
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setEnabled(!motion.matches && hasWebGL())
    update()
    motion.addEventListener("change", update)
    return () => motion.removeEventListener("change", update)
  }, [])
  return enabled
}
