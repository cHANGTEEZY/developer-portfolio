"use client"

import Image from "next/image"
import Link from "next/link"

import { GlassButton } from "@/components/liquid-glass"
import { siteConfig } from "@/lib/site"

export default function Navbar() {
  return (
    <nav
      aria-label="Main"
      className="flex items-center justify-between gap-2 px-4 py-3 sm:px-0"
    >
      <Link
        href="/"
        className="font-maru inline-flex items-center gap-2 rounded-full leading-tight font-bold tracking-tight text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-lg"
        aria-label={`${siteConfig.name}, home`}
      >
        <Image
          src={siteConfig.avatar}
          alt={`${siteConfig.name}'s GitHub avatar`}
          width={40}
          height={40}
          loading="eager"
          unoptimized
          className="size-10 shrink-0 rounded-full"
        />
        <span>{siteConfig.name}</span>
      </Link>
      <div className="flex shrink-0 items-center gap-3 font-sans text-sm sm:gap-6">
        <Link
          href="/#about"
          className="hidden underline-offset-4 hover:underline sm:inline"
        >
          About
        </Link>
        <Link
          href="/#experience"
          className="hidden underline-offset-4 hover:underline sm:inline"
        >
          Experience
        </Link>
        <Link href="/projects" className="underline-offset-4 hover:underline">
          Projects
        </Link>
        <GlassButton asChild size="sm">
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Contact<span className="max-[390px]:hidden"> me</span>
          </a>
        </GlassButton>
      </div>
    </nav>
  )
}
