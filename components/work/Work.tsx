import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import Image from "next/image"
import Link from "next/link"

import { projects } from "@/lib/projects"

import { LayoutWrapper } from "../shell"

const Work = () => {
  return (
    <LayoutWrapper maxWidth="sm" padding="none">
      <section id="projects" aria-labelledby="projects-heading">
        <div className="flex items-center justify-between border-b border-muted px-5 py-10 md:px-2">
          <h2
            id="projects-heading"
            className="font-maru text-3xl font-bold"
          >
            Projects
          </h2>
          <span className="font-mono text-xs text-muted-foreground">
            3+ years
          </span>
        </div>
        <div className="grid grid-cols-1 gap-4 py-10 sm:grid-cols-2">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-border px-5 py-5 transition-colors hover:border-foreground/30 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:px-6"
            >
              <div className="flex min-w-0 items-center gap-3">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt=""
                    className="h-10 w-auto max-w-28 shrink-0 object-contain"
                  />
                ) : (
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border font-mono text-xs">
                    {project.title.slice(0, 1)}
                  </span>
                )}
                <span className="min-w-0">
                  <span className="block font-sans text-sm font-medium">
                    {project.title}
                  </span>
                  <span className="mt-1 block font-sans text-xs leading-5 text-muted-foreground">
                    {project.summary}
                  </span>
                </span>
              </div>
              <HugeiconsIcon
                icon={ArrowUpRight01Icon}
                size={14}
                className="shrink-0 text-muted-foreground transition-transform group-hover:translate-x-px group-hover:-translate-y-px group-hover:text-foreground"
              />
            </Link>
          ))}
        </div>
      </section>
    </LayoutWrapper>
  )
}

export default Work
