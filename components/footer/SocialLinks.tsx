"use client"

import {
  Github01Icon,
  Linkedin01Icon,
  NewTwitterEllipseIcon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import { siteConfig } from "@/lib/site"

import {
  GlassButtonGroup,
  GlassButtonGroupItem,
} from "@/components/liquid-glass"

const social = [
  {
    href: siteConfig.githubUrl,
    label: "Sushank Gurung on GitHub",
    icon: Github01Icon,
  },
  {
    href: siteConfig.linkedinUrl,
    label: "Sushank Gurung on LinkedIn",
    icon: Linkedin01Icon,
  },
  {
    href: `https://x.com/${siteConfig.twitterHandle.slice(1)}`,
    label: "Sushank Gurung on X",
    icon: NewTwitterEllipseIcon,
  },
  {
    href: siteConfig.whatsappUrl,
    label: "Message Sushank Gurung on WhatsApp",
    icon: WhatsappIcon,
  },
] as const

export function SocialLinks() {
  return (
    <GlassButtonGroup aria-label="Social" size="lg" material="clear">
      {social.map(({ href, label, icon }) => (
        <GlassButtonGroupItem
          key={href}
          asChild
          aria-label={label}
          className="w-12 px-0!"
        >
          <a href={href} target="_blank" rel="noopener noreferrer">
            <HugeiconsIcon icon={icon} size={18} strokeWidth={1.75} />
          </a>
        </GlassButtonGroupItem>
      ))}
    </GlassButtonGroup>
  )
}
