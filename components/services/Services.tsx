import { TechStackLogos } from "./TechStackLogos"

const Services = () => {
  return (
    <section
      className="border-b border-muted pb-10"
      aria-labelledby="team-heading"
    >
      <div className="flex flex-col items-center gap-2 text-center">
        <span className="font-mono text-xs text-muted-foreground">ON A TEAM</span>
        <h2
          id="team-heading"
          className="font-maru text-2xl font-bold tracking-tight sm:text-3xl"
        >
          What I can do on your team
        </h2>
        <p className="mt-1 max-w-[58ch] font-sans text-sm leading-relaxed text-muted-foreground">
          Web and mobile product work in React, Expo, TypeScript, and Node or
          Hono. I have done that on a company team and on freelance projects I
          delivered end to end.
        </p>
      </div>
      <div className="mt-10">
        <TechStackLogos />
      </div>
    </section>
  )
}

export default Services
