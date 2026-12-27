"use client"

import Link from "next/link"

import { GlassButton } from "@/components/liquid-glass"
import { projects } from "@/lib/projects"

const Work = () => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto w-full max-w-4xl px-4 pt-10 sm:px-6"
    >
      <div className="flex flex-col items-center gap-2 text-center">
        <h2
          id="projects-heading"
          className="font-maru text-2xl font-bold tracking-tight sm:text-3xl"
        >
          Web and mobile projects
        </h2>
      </div>

      <ul className="mt-10 grid grid-cols-1 border-t border-border sm:grid-cols-2">
        {projects.map((project, index) => {
          const isLastOdd =
            projects.length % 2 === 1 && index === projects.length - 1

          return (
            <li
              key={project.slug}
              className={`flex h-full flex-col items-center gap-4 border-b border-border px-4 py-8 text-center sm:px-8 ${
                isLastOdd ? "sm:col-span-2" : ""
              }`}
            >
              <div className="max-w-[22rem]">
                <p className="font-mono text-xs text-muted-foreground">
                  {project.type}
                </p>
                <h3 className="font-maru mt-2 text-2xl font-bold tracking-tight">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-2 font-sans text-sm leading-6 text-muted-foreground">
                  {project.summary}
                </p>
              </div>
              <GlassButton asChild size="sm" className="mt-auto">
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={`${project.title} case study`}
                >
                  Case study
                </Link>
              </GlassButton>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default Work
