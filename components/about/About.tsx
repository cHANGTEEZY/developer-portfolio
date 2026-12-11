"use client";

import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";

import { HairlinePiece } from "@/components/hairline/HairlinePiece";
import { GlassButton } from "@/components/liquid-glass";
import { Keyboard } from "@/components/ui/hairline";
import { siteConfig } from "@/lib/site";

const PARAGRAPHS = [
  "The first jobs were freelance sites, built late at night in Kathmandu, usually because someone needed them by morning.",
  "Three years on, the clients are software companies in Lalitpur and teams in Nepal and Australia. Some of that work is offline field apps used across all 77 districts, so they have to keep recording when the connection drops. Some of it is community apps on Google Play and the App Store. Some of it is dashboards a team opens every day.",
  "Day to day that is React on the web and React Native with Expo on mobile, TypeScript on both, Node behind the API. When Expo does not wrap a device API, I write the native module in Swift, Kotlin, Objective-C, or Java. I have also put React Native into apps that already had a native shell.",
  "I work alone. You talk to the person who wrote the code, and that is who answers when a release misbehaves.",
  "I am in Kathmandu, UTC+5:45. Noon here is morning in London and late afternoon in Sydney.",
] as const;

const TIMELINE = [
  {
    label: "The start",
    text: "Freelance sites. I learned the job by putting them online.",
  },
  {
    label: "2024",
    text: "Joined Margintop Solutions and Probits in Lalitpur as a web and mobile developer, and kept freelancing.",
  },
  {
    label: "Since then",
    text: "Shipped Oripari to the App Store and Google Play, built Mr. Valuator for property valuers working across Nepal, and shipped MDESK plus client sites in Australia.",
  },
  {
    label: "Today",
    text: "Freelance React and React Native, for people who want one person on the code.",
  },
] as const;

const About = () => {
  return (
    <article className="px-6 sm:px-0">
      <header className="mx-auto max-w-[38rem] text-center">
        <p className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
          About
        </p>
        <h2 className="mt-4 font-maru text-4xl leading-[1.05] font-bold tracking-tight text-balance text-foreground sm:text-5xl">
          React & React Native developer
        </h2>
        <p className="mx-auto mt-6 max-w-[36rem] font-sans text-lg leading-8 text-muted-foreground">
          I&apos;m Sushank Gurung. I build the web side in React and the
          mobile side in React Native and Expo, from Kathmandu.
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

      <ol className="mt-12 max-w-[38rem] border-t border-muted">
        {TIMELINE.map((item) => (
          <li
            key={item.label}
            className="grid gap-1 border-b border-muted py-5 sm:grid-cols-[7.5rem_1fr] sm:gap-8"
          >
            <span className="font-mono text-xs text-muted-foreground">
              {item.label}
            </span>
            <span className="font-sans text-base leading-7 text-foreground/90">
              {item.text}
            </span>
          </li>
        ))}
      </ol>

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

      <div className="mt-12 flex flex-col items-center gap-3">
        <GlassButton
          asChild
          material="tinted"
          size="lg"
          className="bg-foreground text-background"
          icon={<HugeiconsIcon icon={ArrowRight02Icon} />}
        >
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book a call
          </a>
        </GlassButton>
        <a
          href={`mailto:${siteConfig.email}`}
          className="font-mono text-sm text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
        >
          {siteConfig.email}
        </a>
      </div>
    </article>
  );
};

export default About;
