"use client"

import {
  Github01Icon,
  Linkedin01Icon,
  NewTwitterEllipseIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import {
  GlassButtonGroup,
  GlassButtonGroupItem,
} from "@/components/liquid-glass"

const social = [
  {
    href: "https://github.com/cHANGTEEZY",
    label: "Sushank Gurung on GitHub",
    icon: Github01Icon,
  },
  {
    href: "https://www.linkedin.com/in/sushank-gurung/",
    label: "Sushank Gurung on LinkedIn",
    icon: Linkedin01Icon,
  },
  {
    href: "https://x.com/SushankGurung",
    label: "Sushank Gurung on X",
    icon: NewTwitterEllipseIcon,
  },
] as const

export function SocialLinks() {
  return (
    <GlassButtonGroup aria-label="Social" size="lg" material="clear">
      {social.map(({ href, label, icon }) => (
        <GlassButtonGroupItem key={href} asChild aria-label={label} className="w-10 px-0!">
          <a href={href} target="_blank" rel="noopener noreferrer">
            <HugeiconsIcon icon={icon} size={18} strokeWidth={1.75} />
          </a>
        </GlassButtonGroupItem>
      ))}
    </GlassButtonGroup>
  )
}
