"use client"

import {
  Activity,
  Clock,
  MessageSquare,
  Plus,
  Smartphone,
  User,
  Users,
} from "lucide-react"
import Image from "next/image"
import { useTheme } from "next-themes"
import { useMemo, useState, type ReactNode } from "react"

import { HairlinePiece } from "@/components/hairline/HairlinePiece"
import { GlassButton, GlassCard } from "@/components/liquid-glass"
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
} from "@/components/liquid-glass/glass-dialog"
import { Phone, Rebuild } from "@/components/ui/hairline"
import { siteConfig } from "@/lib/site"

import { TechStackLogos } from "./TechStackLogos"

type ServiceCardData = {
  tag: string
  titleLead: string
  titleRest: string
  whatItIs: string[]
  whyUs: string[]
  figure: typeof Phone
  figureLabel: string
}

type ServiceModalData = {
  tag: ServiceCardData["tag"]
  title: string
  description: string
  bullets: Array<{ icon: ReactNode; text: string }>
  ctaLabel: string
}

const SERVICE_CARDS: ServiceCardData[] = [
  {
    tag: "Product",
    titleLead: "Build",
    titleRest: " the web app and the iOS and Android apps beside it",
    whatItIs: [
      "React and TypeScript on the web. React Native and Expo on the phones, so both sides share one language.",
      "A native module in Swift, Kotlin, or Objective-C when the store, the camera, or an existing SDK needs it.",
      "I stay from the first working screen through the EAS build and the store listing.",
    ],
    whyUs: [
      "One developer in Kathmandu. You talk to the person who wrote the files.",
      "Same constraint as the field apps I shipped across Nepal: the app has to work on a bad connection, not only on office wifi.",
    ],
    figure: Phone,
    figureLabel:
      "A phone in layers: glass, board, battery, and shell. Moving across opens the gap.",
  },
  {
    tag: "Consulting",
    titleLead: "Improve",
    titleRest: " a React Native app that is already in the stores",
    whatItIs: [
      "Expo and React Native upgrades on a live app, without throwing away the release you have.",
      "Brownfield work: React Native inside an existing iOS or Android app, plus the native modules the JS side calls.",
      "Features the product already asks for, including subscriptions, in-app purchases, and Apple Wallet or Google Wallet passes.",
      "A slow screen or a brittle module, left in a shape the next change can build on.",
    ],
    whyUs: [
      "I say what changed in the code, in the same thread as the diff.",
      "The codebase should be easier to change when I leave than when I arrived.",
    ],
    figure: Rebuild,
    figureLabel:
      "A tree of packages. The one under the pointer rises, and every package that depends on it follows.",
  },
]

const SERVICE_MODALS: ServiceModalData[] = [
  {
    tag: "Product",
    title: "A new product, from the first screen to the store",
    description:
      "I have spent 3+ years shipping web and mobile apps with React, React Native, and Expo, starting from freelance work in Kathmandu. You work with me from the first call through the release.",
    bullets: [
      {
        icon: <Users className="h-4 w-4" />,
        text: "I stay on the project from the first call through the store build.",
      },
      {
        icon: <Clock className="h-4 w-4" />,
        text: "You hear from me while the work is moving, in the same thread as the code.",
      },
      {
        icon: <Smartphone className="h-4 w-4" />,
        text: "Web in React, mobile in React Native and Expo, TypeScript on both.",
      },
      {
        icon: <MessageSquare className="h-4 w-4" />,
        text: "You talk to the person editing the files.",
      },
      {
        icon: <Smartphone className="h-4 w-4" />,
        text: "I read the diff before it ships, and I add tests on the paths that fail quietly.",
      },
    ],
    ctaLabel: "Book a call",
  },
  {
    tag: "Consulting",
    title: "Help on an app that already has users",
    description:
      "If the app is live, I join where it is stuck: an Expo upgrade, a slow screen, or a feature that has to land on the current codebase.",
    bullets: [
      {
        icon: <User className="h-4 w-4" />,
        text: "The scope follows what is blocking the current release.",
      },
      {
        icon: <Clock className="h-4 w-4" />,
        text: "I answer while the change is in progress, so a wrong turn does not sit for a week.",
      },
      {
        icon: <MessageSquare className="h-4 w-4" />,
        text: "You talk to the person editing the files.",
      },
      {
        icon: <Activity className="h-4 w-4" />,
        text: "Upgrades, slow screens, and new features, left so the next change can build on them.",
      },
    ],
    ctaLabel: "Book a call",
  },
]

function ServiceCard({
  tag,
  titleLead,
  titleRest,
  whatItIs,
  whyUs,
  figure,
  figureLabel,
  onOpen,
}: ServiceCardData & { onOpen: () => void }) {
  return (
    <GlassCard
      className="flex h-full min-w-0 cursor-pointer flex-col rounded-[2rem] p-5 data-[glass-tone=dark]:text-white! data-[glass-tone=light]:text-neutral-900! sm:p-8"
      onClick={onOpen}
    >
      <div className="flex min-w-0 flex-col gap-3">
        <HairlinePiece
          figure={figure}
          label={figureLabel}
          intensity={tag === "Product" ? 0.7 : 0.68}
          align="start"
          frame
          isolate
          className="w-full max-w-[210px]"
        />
        <span className="inline-flex w-fit rounded-full bg-sky-100 px-3 py-1 font-sans text-xs font-medium text-sky-800 dark:bg-[#ddfe7a]/60 dark:text-[#ccf959]">
          {tag}
        </span>
        <h3 className="font-sans text-xl leading-tight font-semibold tracking-tight sm:text-2xl">
          <span className="text-sky-700 dark:text-sky-300">{titleLead}</span>
          <span>{titleRest}</span>
        </h3>
      </div>

      <div className="mt-6 hidden border-t border-foreground/20 pt-6 md:block dark:border-border/80">
        <p className="font-mono text-xs font-medium tracking-wide text-muted-foreground uppercase">
          What it is
        </p>
        <ul className="mt-3 space-y-2 font-sans text-sm leading-relaxed text-muted-foreground">
          {whatItIs.map((line, i) => (
            <li key={`${tag}-what-${i}`}>{line}</li>
          ))}
        </ul>
      </div>

      <div className="mt-6 hidden border-t border-foreground/20 pt-6 md:block dark:border-border/80">
        <p className="font-mono text-xs font-medium tracking-wide text-muted-foreground uppercase">
          How I work on it
        </p>
        <ul className="mt-3 space-y-2 font-sans text-sm leading-relaxed text-muted-foreground">
          {whyUs.map((line, i) => (
            <li key={`${tag}-why-${i}`}>{line}</li>
          ))}
        </ul>
      </div>

      <div className="mt-4 flex justify-start md:mt-auto md:pt-8">
        <GlassButton
          size="sm"
          icon={<Plus className="size-3.5" />}
          aria-label={`More about ${tag}`}
          onClick={(e) => {
            e.stopPropagation()
            onOpen()
          }}
        >
          More
        </GlassButton>
      </div>
    </GlassCard>
  )
}

const Services = () => {
  const { resolvedTheme } = useTheme()
  const [openTag, setOpenTag] = useState<ServiceCardData["tag"] | null>(null)
  const [panel, setPanel] = useState<ServiceModalData | null>(null)

  const modalByTag = useMemo(() => {
    const map = new Map<ServiceCardData["tag"], ServiceModalData>()
    for (const m of SERVICE_MODALS) map.set(m.tag, m)
    return map
  }, [])

  function openService(tag: ServiceCardData["tag"]) {
    const modal = modalByTag.get(tag)
    if (!modal) return
    setPanel(modal)
    setOpenTag(tag)
  }

  return (
    <>
      <TechStackLogos className="mb-10 sm:mb-12" />
      <section className="@container rounded-[2rem] bg-muted p-3 sm:p-6">
        <div className="mt-4 px-2 text-center sm:mt-5 sm:px-10">
          <span className="font-mono text-xs text-muted-foreground">
            Services
          </span>
          <h2 className="mt-2 font-sans text-xl font-semibold sm:text-2xl">
            Web and mobile, built in Kathmandu.
          </h2>
          <h2 className="font-sans text-xl font-semibold text-muted-foreground sm:text-2xl">
            New apps, and apps that are already live. React on the web, React
            Native and Expo on mobile, TypeScript on both.
          </h2>
        </div>

        <div className="flex flex-col gap-4 sm:gap-6">
          <div className="mt-8 grid grid-cols-1 gap-4 @min-[52rem]:grid-cols-2 @min-[52rem]:items-stretch sm:mt-10 sm:gap-6">
            {SERVICE_CARDS.map((card) => (
              <ServiceCard
                key={`${card.tag}-${resolvedTheme ?? "theme"}`}
                {...card}
                onOpen={() => openService(card.tag)}
              />
            ))}
          </div>

          <GlassCard
            key={resolvedTheme ?? "theme"}
            className="flex flex-col items-center justify-center gap-4 rounded-[2rem] p-8 data-[glass-tone=dark]:text-white! data-[glass-tone=light]:text-neutral-900!"
          >
            <div className="flex items-center justify-center gap-3">
              <div className="relative h-10 w-auto">
                <Image
                  src="/aiStatementLight.webp"
                  alt="AI statement"
                  width={96}
                  height={40}
                  className="block h-10 w-auto dark:hidden"
                  priority={false}
                />
                <Image
                  src="/aiStatementDark.webp"
                  alt="AI statement"
                  width={96}
                  height={40}
                  className="hidden h-10 w-auto dark:block"
                  priority={false}
                />
              </div>
            </div>
            <span className="font-mono text-xs">How I use AI</span>
            <p className="px-4 text-center font-sans text-sm leading-relaxed">
              I use AI to draft and to search. I still read the diff. A change
              I can&apos;t explain does not go out.
            </p>
          </GlassCard>
        </div>

        <GlassDialog
          key={resolvedTheme ?? "theme"}
          open={openTag !== null}
          onOpenChange={(open) => {
            if (!open) setOpenTag(null)
          }}
          onOpenChangeComplete={(open) => {
            if (!open) setPanel(null)
          }}
        >
          {panel ? (
            <GlassDialogContent className="data-[glass-tone=dark]:text-white! data-[glass-tone=light]:text-neutral-900!">
              <GlassDialogTitle className="font-sans">
                {panel.title}
              </GlassDialogTitle>
              <GlassDialogDescription className="font-sans">
                {panel.description}
              </GlassDialogDescription>
              <ul className="max-h-[40dvh] min-h-0 space-y-3 overflow-y-auto text-sm text-muted-foreground">
                {panel.bullets.map((b, idx) => (
                  <li
                    key={`${panel.tag}-bullet-${idx}`}
                    className="flex items-start gap-3"
                  >
                    <span className="mt-0.5 inline-flex text-muted-foreground">
                      {b.icon}
                    </span>
                    <span className="font-sans leading-relaxed">{b.text}</span>
                  </li>
                ))}
              </ul>
              <GlassDialogFooter>
                <GlassDialogClose>Close</GlassDialogClose>
                <GlassButton
                  asChild
                  material="tinted"
                  size="lg"
                  className="bg-[#0088ff] text-white"
                >
                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {panel.ctaLabel}
                  </a>
                </GlassButton>
              </GlassDialogFooter>
            </GlassDialogContent>
          ) : null}
        </GlassDialog>
      </section>
    </>
  )
}

export default Services
