import { ArrowUpRight, Map, ReceiptText } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import Navbar from "@/components/navbar/Navbar"
import JsonLd from "@/components/seo/JsonLd"
import { LayoutWrapper } from "@/components/shell"
import { projects } from "@/lib/projects"
import { getSiteUrl, pageMetadata, siteConfig } from "@/lib/site"

const title = "Web and Mobile Projects"
const description =
  "Explore my web and mobile projects, including a field app for property valuers in Nepal, a community app for Nepalis in Australia and a student dashboard."

export const metadata = pageMetadata({
  path: "/projects",
  title,
  description,
  image: "/og/projects.png",
  alt: `Web and mobile projects by ${siteConfig.name}`,
})

const groups = [
  {
    heading: "Client and product work",
    items: projects.filter((project) => project.type !== "Personal project"),
  },
  {
    heading: "Personal projects",
    items: projects.filter((project) => project.type === "Personal project"),
  },
]

export default function ProjectsPage() {
  const base = getSiteUrl()
  return (
    <LayoutWrapper maxWidth="sm" padding="none">
      <Navbar />
      <main className="px-5 pt-14 pb-28 sm:px-0 sm:pt-20">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: title,
            description,
            url: `${base}/projects`,
            author: {
              "@type": "Person",
              name: siteConfig.name,
              url: `${base}/`,
            },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: groups
                .flatMap((group) => group.items)
                .map((project, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  name: project.title,
                  url: `${base}/projects/${project.slug}`,
                })),
            },
          }}
        />
        <h1 className="font-maru text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          Web and mobile projects
        </h1>
        <p className="mt-5 max-w-lg font-sans text-lg leading-8 text-muted-foreground">
          Each case study covers what I built, the decisions I made and how the
          software works.
        </p>
        {groups.map(({ heading, items }) => (
          <section key={heading} className="mt-14">
            <h2 className="mb-4 font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
              {heading}
            </h2>
            <ul className="divide-y border-y">
              {items.map((project) => {
                const Icon =
                  project.slug === "trailnav-nepal" ? Map : ReceiptText
                return (
                  <li key={project.slug}>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group flex items-start gap-4 py-6 focus-visible:outline-2 focus-visible:outline-offset-4 sm:gap-6"
                    >
                      <span className="mt-1 flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-muted/50">
                        {project.image ? (
                          <Image
                            src={project.image}
                            alt=""
                            className={
                              project.slug === "heart-to-help"
                                ? "size-full bg-white object-cover object-left"
                                : "size-full bg-white object-contain p-1.5"
                            }
                          />
                        ) : (
                          <Icon size={24} aria-hidden />
                        )}
                      </span>
                      <div className="flex-1">
                        <h3 className="font-maru text-xl font-bold tracking-tight underline-offset-4 group-hover:underline">
                          {project.title}
                        </h3>
                        <p className="mt-1.5 font-sans text-sm leading-6 text-muted-foreground">
                          {project.summary}
                        </p>
                      </div>
                      <ArrowUpRight
                        size={18}
                        className="mt-1.5 shrink-0"
                        aria-hidden
                      />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </main>
    </LayoutWrapper>
  )
}
