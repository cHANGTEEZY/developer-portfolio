import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { ReactNode } from "react"

import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram"
import { CaseStudyToc, type TocItem } from "@/components/projects/CaseStudyToc"
import JsonLd from "@/components/seo/JsonLd"
import { LayoutWrapper } from "@/components/shell"
import {
  getProject,
  projects,
  type CodeSnippet,
  type Project,
} from "@/lib/projects"
import { getSiteUrl, pageMetadata, siteConfig } from "@/lib/site"

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return { title: "Project" }

  return pageMetadata({
    path: `/projects/${project.slug}`,
    title: project.seoTitle,
    description: project.seoDescription,
    image: `/og/${project.slug}.png`,
    alt: `${project.title} case study by ${siteConfig.name}`,
    type: "article",
  })
}

const labelClass =
  "font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase"
const bodyClass = "font-sans text-base leading-8 text-foreground/90"
const listClass =
  "list-disc space-y-2 pl-5 font-sans text-sm leading-7 text-foreground/90 marker:text-muted-foreground"
const linkClass =
  "font-mono text-sm text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"

function Section({
  id,
  label,
  children,
  wide = false,
}: {
  id: string
  label: string
  children: ReactNode
  wide?: boolean
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={wide ? "mt-14 scroll-mt-8" : "mt-14 max-w-[40rem] scroll-mt-8"}
    >
      <h2 id={`${id}-heading`} className={labelClass}>
        {label}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="space-y-4">
      {items.map((text) => (
        <p key={text} className={bodyClass}>
          {text}
        </p>
      ))}
    </div>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className={listClass}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function Snippet({ snippet }: { snippet: CodeSnippet }) {
  return (
    <figure className="mt-5 overflow-hidden rounded-2xl border border-border">
      <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-2">
        <span className="font-mono text-[0.7rem] tracking-[0.12em] text-muted-foreground uppercase">
          {snippet.language}
        </span>
        {snippet.source ? (
          <a
            href={snippet.source.href}
            target="_blank"
            rel="noopener noreferrer"
            className="truncate font-mono text-[0.7rem] text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            {snippet.source.label}
          </a>
        ) : null}
      </div>
      <pre className="overflow-x-auto bg-muted/40 px-4 py-4 font-mono text-[0.75rem] leading-6 text-foreground">
        <code>{snippet.code}</code>
      </pre>
      {snippet.caption ? (
        <figcaption className="border-t border-border px-4 py-2 font-sans text-xs leading-5 text-muted-foreground">
          {snippet.caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

function tocFor(project: Project): TocItem[] {
  const items: TocItem[] = [{ id: "at-a-glance", label: "At a glance" }]
  if (project.context?.length) items.push({ id: "context", label: "Context" })
  if (project.challenge) items.push({ id: "challenge", label: "The challenge" })
  if (project.scope?.length)
    items.push({ id: "role", label: "My role and scope" })
  if (project.solution?.length)
    items.push({ id: "solution", label: "Solution" })
  if (project.architecture)
    items.push({ id: "architecture", label: "Architecture" })
  if (project.deepDives?.length) {
    items.push({ id: "deep-dives", label: "Deep dives" })
    for (const dive of project.deepDives) {
      items.push({ id: dive.id, label: dive.title, depth: 1 })
    }
  }
  if (project.results?.length) items.push({ id: "results", label: "Results" })
  if (project.lessons?.length)
    items.push({ id: "lessons", label: "Lessons learned" })
  if (project.next?.length)
    items.push({ id: "next", label: "What I'd do next" })
  return items
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const toc = tocFor(project)
  const showToc = toc.length > 3
  const base = getSiteUrl()
  const pageUrl = `${base}/projects/${project.slug}`
  const projectJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: project.title,
        description: project.seoDescription,
        url: pageUrl,
        image: `${base}/og/${project.slug}.png`,
        author: {
          "@type": "Person",
          "@id": `${base}/#person`,
          name: siteConfig.name,
          url: `${base}/`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: siteConfig.name,
            item: `${base}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${base}/projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: pageUrl,
          },
        ],
      },
    ],
  }

  const facts: { label: string; value: string }[] = [
    { label: "Role", value: project.role },
    { label: "Type", value: project.type },
    ...(project.timeline
      ? [{ label: "Timeline", value: project.timeline }]
      : []),
    ...(project.team ? [{ label: "Team", value: project.team }] : []),
    { label: "Platforms", value: project.platforms.join(", ") },
    ...(project.status ? [{ label: "Status", value: project.status }] : []),
  ]

  return (
    <LayoutWrapper maxWidth="lg" padding="none">
      <JsonLd data={projectJsonLd} />
      <div
        className={
          showToc
            ? "mx-auto max-w-screen-sm lg:grid lg:max-w-none lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-16 lg:px-6"
            : "mx-auto max-w-screen-sm"
        }
      >
        <article className="min-w-0 px-6 py-10 sm:px-0">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground"
          >
            <Link href="/" className={linkClass}>
              {siteConfig.name}
            </Link>
            <span aria-hidden>/</span>
            <Link href="/projects" className={linkClass}>
              Projects
            </Link>
            <span aria-hidden>/</span>
            <span aria-current="page">{project.title}</span>
          </nav>

          <header className="mt-6 max-w-[40rem]">
            {project.image ? (
              <Image
                src={project.image}
                alt={`${project.title} logo`}
                className="mb-6 h-12 w-auto max-w-40 object-contain"
              />
            ) : null}
            <p className={labelClass}>Case study · {project.type}</p>
            <h1 className="font-maru mt-3 text-4xl leading-[1.05] font-bold tracking-tight text-foreground sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 font-sans text-lg leading-8 text-muted-foreground">
              {project.summary}
            </p>
          </header>

          <section
            id="at-a-glance"
            aria-labelledby="at-a-glance-heading"
            className="mt-10 scroll-mt-8 rounded-2xl border border-border p-5 sm:p-6"
          >
            <h2 id="at-a-glance-heading" className={labelClass}>
              At a glance
            </h2>
            <dl className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-mono text-[0.7rem] tracking-[0.12em] text-muted-foreground uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 font-sans text-sm leading-6 text-foreground">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
            {project.stack.length > 0 ? (
              <div className="mt-5">
                <p className="font-mono text-[0.7rem] tracking-[0.12em] text-muted-foreground uppercase">
                  Stack
                </p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-border px-3 py-1 font-sans text-xs text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {project.links.length > 0 ? (
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                {project.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>

          {showToc ? (
            <details className="mt-8 rounded-2xl border border-border px-5 py-4 lg:hidden">
              <summary className="cursor-pointer font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
                On this page
              </summary>
              <ul className="mt-3 space-y-1.5">
                {toc.map((item) => (
                  <li
                    key={item.id}
                    className={item.depth === 1 ? "pl-4" : undefined}
                  >
                    <a
                      href={`#${item.id}`}
                      className="font-sans text-sm text-foreground/90 underline decoration-border underline-offset-4 hover:decoration-foreground"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          ) : null}

          {project.context?.length ? (
            <Section id="context" label="Context">
              <Paragraphs items={project.context} />
            </Section>
          ) : null}

          {project.challenge ? (
            <Section id="challenge" label="The challenge">
              <p className={bodyClass}>{project.challenge.summary}</p>
              {project.challenge.constraints?.length ? (
                <>
                  <p className="mt-6 font-mono text-[0.7rem] tracking-[0.12em] text-muted-foreground uppercase">
                    Constraints
                  </p>
                  <div className="mt-3">
                    <BulletList items={project.challenge.constraints} />
                  </div>
                </>
              ) : null}
            </Section>
          ) : null}

          {project.scope?.length ? (
            <Section id="role" label="My role and scope">
              <BulletList items={project.scope} />
            </Section>
          ) : null}

          {project.solution?.length ? (
            <Section id="solution" label="Solution">
              <Paragraphs items={project.solution} />
            </Section>
          ) : null}

          {project.architecture ? (
            <Section id="architecture" label="Architecture" wide>
              <ArchitectureDiagram
                architecture={project.architecture}
                id={project.slug}
              />
              {project.architecture.notes?.length ? (
                <div className="mt-4 max-w-[40rem]">
                  {project.architecture.notes.map((note) => (
                    <p
                      key={note}
                      className="font-sans text-xs leading-6 text-muted-foreground"
                    >
                      {note}
                    </p>
                  ))}
                </div>
              ) : null}
            </Section>
          ) : null}

          {project.deepDives?.length ? (
            <Section id="deep-dives" label="Deep dives" wide>
              <div className="space-y-14">
                {project.deepDives.map((dive, index) => (
                  <article
                    key={dive.id}
                    id={dive.id}
                    aria-labelledby={`${dive.id}-heading`}
                    className="scroll-mt-8"
                  >
                    <div className="max-w-[40rem]">
                      <p className="font-mono text-xs text-muted-foreground">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3
                        id={`${dive.id}-heading`}
                        className="font-maru mt-1 text-2xl leading-tight font-bold tracking-tight text-foreground"
                      >
                        {dive.title}
                      </h3>
                      <p className="mt-5 font-mono text-[0.7rem] tracking-[0.12em] text-muted-foreground uppercase">
                        Problem
                      </p>
                      <p className={`mt-2 ${bodyClass}`}>{dive.problem}</p>
                      <p className="mt-5 font-mono text-[0.7rem] tracking-[0.12em] text-muted-foreground uppercase">
                        Approach
                      </p>
                      <div className="mt-2">
                        <Paragraphs items={dive.approach} />
                      </div>
                      {dive.tradeoffs?.length ? (
                        <>
                          <p className="mt-5 font-mono text-[0.7rem] tracking-[0.12em] text-muted-foreground uppercase">
                            Tradeoffs
                          </p>
                          <div className="mt-2">
                            <BulletList items={dive.tradeoffs} />
                          </div>
                        </>
                      ) : null}
                    </div>
                    {dive.snippet ? <Snippet snippet={dive.snippet} /> : null}
                  </article>
                ))}
              </div>
            </Section>
          ) : null}

          {project.results?.length ? (
            <Section id="results" label="Results">
              <BulletList items={project.results} />
            </Section>
          ) : null}

          {project.lessons?.length ? (
            <Section id="lessons" label="Lessons learned">
              <BulletList items={project.lessons} />
            </Section>
          ) : null}

          {project.next?.length ? (
            <Section id="next" label="What I'd do next">
              <BulletList items={project.next} />
            </Section>
          ) : null}

          <div className="mt-16 border-t border-border pt-6">
            <Link
              href="/projects"
              className="font-mono text-xs text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              All projects
            </Link>
          </div>
        </article>

        {showToc ? (
          <aside className="hidden lg:block">
            <div className="sticky top-8 py-10">
              <CaseStudyToc items={toc} />
            </div>
          </aside>
        ) : null}
      </div>
    </LayoutWrapper>
  )
}
