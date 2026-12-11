"use client"

import { useTheme } from "next-themes"
import { startTransition, useEffect, useState } from "react"

import { Switch } from "@/components/liquid-glass/controls/Switch"

const DarkModeToggle = () => {
  const { setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    startTransition(() => setMounted(true))
  }, [])

  const isDark = resolvedTheme === "dark"

  return (
    <div
      className="pointer-events-auto fixed right-6 bottom-6 z-50 flex items-center justify-center sm:right-8 sm:bottom-8"
      aria-label="Toggle color theme"
    >
      <Switch
        label="Dark mode"
        labelSide="left"
        size="sm"
        checked={mounted ? isDark : false}
        onChange={(next) => setTheme(next ? "dark" : "light")}
      />
    </div>
  )
}

export default DarkModeToggle
