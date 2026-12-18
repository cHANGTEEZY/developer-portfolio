"use client"

import { useEffect, useState } from "react"

import { GlassSlideToConfirm } from "@/components/liquid-glass"
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
} from "@/components/liquid-glass/glass-dialog"

type PendingLink = {
  href: string
  host: string
}

function externalUrl(anchor: HTMLAnchorElement) {
  const raw = anchor.getAttribute("href")
  if (!raw || raw.startsWith("#") || anchor.hasAttribute("download")) return null
  let url: URL
  try {
    url = new URL(anchor.href, window.location.href)
  } catch {
    return null
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return null
  if (url.origin === window.location.origin) return null
  return url
}

/** Asks before an ordinary click leaves the site. Modifier clicks still open straight away. */
export function ExternalLinkConfirm() {
  const [pending, setPending] = useState<PendingLink | null>(null)

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const target = event.target
      if (!(target instanceof Element)) return
      const anchor = target.closest("a")
      if (!(anchor instanceof HTMLAnchorElement)) return
      const url = externalUrl(anchor)
      if (!url) return
      event.preventDefault()
      event.stopPropagation()
      setPending({ href: url.href, host: url.host })
    }
    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [])

  return (
    <GlassDialog
      open={pending !== null}
      onOpenChange={(open) => {
        if (!open) setPending(null)
      }}
    >
      <GlassDialogContent>
        <GlassDialogTitle>Open this link?</GlassDialogTitle>
        <GlassDialogDescription>
          {pending
            ? `This opens ${pending.host} in a new tab.`
            : "This opens another site in a new tab."}
        </GlassDialogDescription>
        {pending ? (
          <GlassSlideToConfirm
            key={pending.href}
            size="md"
            pendingLabel="Opening"
            successLabel="Opened"
            errorLabel="Could not open it. Slide to retry."
            fillClassName="bg-neutral-950 text-white dark:bg-white dark:text-neutral-950"
            onConfirm={() => {
              const opened = window.open(pending.href, "_blank")
              // Sites that send Cross-Origin-Opener-Policy make this return null even
              // when the tab opened. A real block looks the same, so don't call it a failure.
              if (opened) {
                try {
                  opened.opener = null
                } catch {
                  // The tab is open. A cross-origin page does not allow clearing opener.
                }
              }
              window.setTimeout(() => setPending(null), 700)
            }}
          >
            Slide to open
          </GlassSlideToConfirm>
        ) : null}
        <GlassDialogFooter>
          <GlassDialogClose>Cancel</GlassDialogClose>
        </GlassDialogFooter>
      </GlassDialogContent>
    </GlassDialog>
  )
}
