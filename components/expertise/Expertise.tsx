import { SKILL_GROUPS } from "./data"
import AppLogosCarousel from "./Carousel"

const Expertise = () => {
  return (
    <section className="mb-10 border-b border-muted pb-10" aria-labelledby="skills-heading">
      <div className="flex flex-col items-center justify-center gap-2">
        <span className="font-mono text-xs text-muted-foreground">SKILLS</span>
        <h2 id="skills-heading" className="text-2xl font-bold sm:text-3xl">
          The stack I can defend
        </h2>
      </div>

      <AppLogosCarousel />

      <div className="mx-auto grid max-w-3xl gap-8 px-6 sm:px-0">
        {SKILL_GROUPS.map((group) => (
          <div key={group.name}>
            <h3 className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
              {group.name}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item.name}
                  className="rounded-full border border-border px-3 py-1 font-sans text-xs text-foreground"
                >
                  {item.name}
                  {item.learning ? (
                    <span className="ml-2 text-muted-foreground">learning</span>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Expertise
