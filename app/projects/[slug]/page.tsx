import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram"
import { LayoutWrapper } from "@/components/shell"
import { getProject, projects } from "@/lib/projects"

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

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: [
        {
          url: `/og/${project.slug}.png`,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
      images: [`/og/${project.slug}.png`],
    },
  }
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  return (
    <LayoutWrapper maxWidth="sm" padding="none">
      <article className="px-6 py-10 sm:px-0">
        <Link
          href="/#projects"
          className="font-mono text-xs text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          All projects
        </Link>
        <header className="mt-6 max-w-[40rem]">
          {project.image ? (
            <Image
              src={project.image}
              alt=""
              className="mb-6 h-12 w-auto max-w-40 object-contain"
            />
          ) : null}
          <h1 className="font-maru text-4xl leading-[1.05] font-bold tracking-tight text-foreground sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 font-sans text-lg leading-8 text-muted-foreground">
            {project.summary}
          </p>
        </header>

        <section className="mt-10 max-w-[40rem] space-y-3">
          <h2 className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
            Problem
          </h2>
          <p className="font-sans text-base leading-8 text-foreground/90">
            {project.problem}
          </p>
        </section>

        <section className="mt-10 max-w-[40rem] space-y-3">
          <h2 className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
            My role
          </h2>
          <p className="font-sans text-base leading-8 text-foreground/90">
            {project.role}
          </p>
        </section>

        {project.stack.length > 0 ? (
          <section className="mt-10 max-w-[40rem]">
            <h2 className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
              Stack
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border px-3 py-1 font-sans text-xs text-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {project.diagram ? (
          <section className="mt-10">
            <h2 className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
              Architecture
            </h2>
            <div className="mt-4">
              <ArchitectureDiagram nodes={project.diagram} />
            </div>
          </section>
        ) : null}

        {project.decisions.length > 0 ? (
          <section className="mt-10 max-w-[40rem]">
            <h2 className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
              Engineering decisions
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 font-sans text-sm leading-7 text-foreground/90">
              {project.decisions.map((decision) => (
                <li key={decision}>{decision}</li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="mt-10 max-w-[40rem]">
          <h2 className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
            Links
          </h2>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            {project.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </LayoutWrapper>
  )
}
