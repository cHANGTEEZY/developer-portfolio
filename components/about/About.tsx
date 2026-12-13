"use client";

import Image from "next/image";

import { HairlinePiece } from "@/components/hairline/HairlinePiece";
import { GlassButton } from "@/components/liquid-glass";
import { Keyboard } from "@/components/ui/hairline";
import { siteConfig } from "@/lib/site";

const PARAGRAPHS = [
  "For about 3 years I've built products in React, React Native with Expo, TypeScript, and Node with Hono. I've worked on teams at companies, and I've also delivered solo freelance projects end to end.",
  "Some of that work is field apps used across Nepal, so they have to keep recording when the connection drops. Some of it is a community app on Google Play and the App Store. Some of it is dashboards a team opens every day.",
  "Day to day that is React on the web and React Native with Expo on mobile, TypeScript on both, and Node or Hono behind the API.",
  "I am in Kathmandu, UTC+5:45. Noon here is morning in London and late afternoon in Sydney.",
] as const;

const LINKS = [
  { href: `mailto:${siteConfig.email}`, label: siteConfig.email },
  { href: siteConfig.linkedinUrl, label: "LinkedIn" },
  { href: siteConfig.whatsappUrl, label: "WhatsApp" },
] as const;

const About = () => {
  return (
    <article className="px-6 sm:px-0">
      <header className="mx-auto max-w-[38rem] text-center">
        <p className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
          About
        </p>
        <h2 className="mt-4 font-maru text-4xl leading-[1.05] font-bold tracking-tight text-balance text-foreground sm:text-5xl">
          Software engineer
        </h2>
        <p className="mx-auto mt-6 max-w-[36rem] font-sans text-lg leading-8 text-muted-foreground">
          I&apos;m Sushank Gurung, a full-stack engineer in Kathmandu. I take
          a product from the screen someone uses through to the API behind it,
          on the web and on the phone.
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
        {PARAGRAPHS.map((paragraph) => (
          <p
            key={paragraph}
            className="font-sans text-base leading-8 tracking-[0.01em] text-foreground/90"
          >
            {paragraph}
          </p>
        ))}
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
        {/* TODO: add public/resume.pdf. The file is not in the repo yet. */}
        <GlassButton asChild size="sm"><a href="/resume.pdf">Download resume</a></GlassButton>
        <GlassButton asChild size="sm"><a href={siteConfig.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a></GlassButton>
      </div>
    </article>
  );
};

export default About;
