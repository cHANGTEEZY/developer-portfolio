"use client"

import { useEffect, useState } from "react"

import { cn } from "@/lib/utils"

export type TocItem = {
  id: string
  label: string
  depth?: 0 | 1
}

/** Sticky "On this page" list. Highlights the section in view. */
export function CaseStudyToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string | null>(items[0]?.id ?? null)

  useEffect(() => {
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element !== null)
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: "0px 0px -70% 0px", threshold: 0 }
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [items])

  return (
    <nav aria-label="On this page">
      <p className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
        On this page
      </p>
      <ul className="mt-3 space-y-1.5 border-l border-border">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              className={cn(
                "-ml-px block border-l py-0.5 font-sans text-xs leading-5 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                item.depth === 1 ? "pl-6" : "pl-3",
                active === item.id
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
