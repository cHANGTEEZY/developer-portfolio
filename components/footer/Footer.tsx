import { ArrowUp, ArrowUpRight, MapPin } from "lucide-react"

import { SocialLinks } from "@/components/footer/SocialLinks"
import { siteConfig } from "@/lib/site"
import { Wordmark } from "./Wordmark"

export default function Footer() {
  // The Worker clock only starts when the request arrives.
  // oxlint-disable-next-line react/purity -- determine the year at request time
  const year = new Date().getFullYear()

  return (
    <footer className="mx-auto mt-10 w-full max-w-[110rem] px-4 pb-16 font-sans sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-6 border-t border-border pt-9">
        <a
          href={`mailto:${siteConfig.email}`}
          className="inline-flex max-w-full min-w-0 items-center gap-2 rounded-sm text-base font-medium tracking-tight hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-xl"
        >
          <span className="wrap-anywhere">{siteConfig.email}</span>
          <ArrowUpRight size={18} className="shrink-0" aria-hidden />
        </a>
        <SocialLinks />
      </div>

      <Wordmark />

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-border pt-5 font-mono text-xs text-muted-foreground">
        <span>
          © {year} {siteConfig.name}
        </span>
        <span className="order-last flex items-center gap-1.5 max-sm:basis-full sm:order-none">
          <MapPin size={14} aria-hidden />
          Kathmandu, Nepal · UTC+5:45
        </span>
        <a
          href="#top"
          className="inline-flex items-center gap-2 rounded-sm py-2 text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Back to top <ArrowUp size={15} aria-hidden />
        </a>
      </div>
    </footer>
  )
}
