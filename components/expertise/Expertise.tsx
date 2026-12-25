import { ChevronDown, Layers3 } from "lucide-react"

import { SKILL_GROUPS } from "./data"
import { StackCard } from "./StackCard"

export default function Expertise() {
  return (
    <section id="skills" aria-labelledby="skills-heading">
      <div className="flex flex-col items-center gap-2 text-center">
        <span className="font-mono text-xs text-muted-foreground">SKILLS</span>
        <h2
          id="skills-heading"
          className="font-maru text-2xl font-bold tracking-tight sm:text-3xl"
        >
          The stack I can defend
        </h2>
      </div>

      <div className="mx-auto mt-10 grid max-w-lg gap-4 min-[900px]:max-w-none min-[900px]:grid-cols-2">
        <StackCard kind="mobile" />
        <StackCard kind="web" />
        <StackCard kind="backend" />
      </div>

      <details className="group mx-auto mt-6 max-w-screen-sm border-b border-muted pb-10 font-sans">
        <summary className="mx-auto flex w-fit cursor-pointer list-none items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
          <Layers3 size={16} aria-hidden />
          Full toolkit
          <ChevronDown
            size={14}
            className="group-open:rotate-180 motion-safe:transition-transform"
            aria-hidden
          />
        </summary>
        <dl className="mt-5 divide-y divide-border/60">
          {SKILL_GROUPS.map(({ name, items }) => (
            <div
              key={name}
              className="grid gap-2 py-4 sm:grid-cols-[10rem_1fr] sm:gap-5"
            >
              <dt className="font-mono text-xs leading-6 text-muted-foreground">
                {name}
              </dt>
              <dd className="text-sm leading-6">
                {items
                  .map((item) =>
                    item.learning ? item.name + " (learning)" : item.name
                  )
                  .join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </details>
    </section>
  )
}
