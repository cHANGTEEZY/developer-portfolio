"use client"

import Image from "next/image"
import Link from "next/link"

import { HairlinePiece } from "@/components/hairline/HairlinePiece"
import { GlassButton } from "@/components/liquid-glass"
import { Keyboard } from "@/components/ui/hairline"
import { siteConfig } from "@/lib/site"

const LINKS = [
  { href: `mailto:${siteConfig.email}`, label: siteConfig.email },
  { href: siteConfig.linkedinUrl, label: "LinkedIn" },
  { href: siteConfig.whatsappUrl, label: "WhatsApp" },
] as const

const About = () => {
  return (
    <article id="about" className="scroll-mt-8 px-6 sm:px-0">
      <header className="mx-auto max-w-[38rem] text-center">
        <h1 className="font-maru text-4xl leading-[1.1] font-bold tracking-tight text-balance text-foreground sm:text-5xl">
          {siteConfig.name}{" "}
          <span className="mt-3 block font-sans text-xl font-medium tracking-normal text-muted-foreground sm:text-2xl">
            {siteConfig.jobTitle}
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-[36rem] font-sans text-lg leading-8 text-muted-foreground">
          I build web and mobile apps for teams in Nepal and Australia. I work
          with React on the web and React Native on iOS and Android.
        </p>
        <p className="mt-6 font-mono text-xs text-muted-foreground">
          Kathmandu, Nepal
          <span className="px-2 text-muted-foreground/40">·</span>
          UTC+5:45
          <span className="px-2 text-muted-foreground/40">·</span>
          3+ years
        </p>
      </header>

      <HairlinePiece
        figure={Keyboard}
        label="A keyboard. The key under the pointer sinks, and its neighbours follow."
        intensity={0.72}
        play
        className="mt-12 max-w-[420px]"
      />

      <div className="mt-12 max-w-[38rem] space-y-6">
        <p className="font-sans text-base leading-8 tracking-[0.01em] text-foreground/90">
          A property valuer in Nepal can lose phone signal halfway through a
          site visit. I built{" "}
          <Link
            className="underline underline-offset-4"
            href="/projects/mr-valuator"
          >
            Mr. Valuator
          </Link>{" "}
          so they can keep taking photos and recording measurements offline. The
          app syncs their work when the connection returns.
        </p>
        <p className="font-sans text-base leading-8 tracking-[0.01em] text-foreground/90">
          At Probits, I built and launched{" "}
          <Link
            className="underline underline-offset-4"
            href="/projects/oripari"
          >
            Oripari
          </Link>
          , a community app where Nepalis in Australia can find a room, look for
          jobs and meet people at local events.
        </p>
      </div>

      <figure className="mt-12 max-w-[38rem] overflow-hidden rounded-2xl">
        <Image
          src="/kathmandu_dark.png"
          alt="Kathmandu"
          width={1000}
          height={1000}
          className="hidden h-auto w-full object-cover dark:block"
        />
        <Image
          src="/kathmandu_white.png"
          alt="Kathmandu"
          width={1000}
          height={1000}
          className="block h-auto w-full object-cover dark:hidden"
        />
      </figure>

      <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2">
        {LINKS.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target={link.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={
                link.href.startsWith("mailto:")
                  ? undefined
                  : "noopener noreferrer"
              }
              className="font-mono text-sm text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap gap-2">
        {/* TODO: add public/resume.pdf, then restore the download button. */}
        <GlassButton asChild size="sm">
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </GlassButton>
      </div>
    </article>
  )
}

export default About
