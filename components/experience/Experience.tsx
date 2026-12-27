import { Timeline, type TimelineEntry } from "@/components/ui/timeline"

type Role = {
  company: string
  place?: string
  role: string
  dates: string
  bullets: string[]
}

const ROLES: Role[] = [
  {
    company: "Margintop Solutions",
    place: "Lalitpur",
    role: "Frontend / Full-Stack Developer",
    dates: "Jun 2025 – Nov 2026",
    bullets: [
      "MDESK, an institute-management SaaS for education consultancies.",
      "The reusable React dashboard system.",
      "The Clinical Talent Australia site and dashboard.",
    ],
  },
  {
    company: "Amnil Technologies",
    role: "Frontend Developer Intern",
    dates: "Feb 2025 – May 2025",
    bullets: [
      "Built the frontend of CV Manager, an applicant tracking system.",
      "React, TypeScript, Tailwind, and shadcn/ui.",
    ],
  },
  {
    company: "Probits",
    place: "Lalitpur",
    role: "Web & Mobile Developer",
    dates: "Feb 2024 – Jan 2025",
    bullets: [
      "Built and shipped Oripari with React Native and Firebase.",
      "Released it on Google Play and the App Store.",
    ],
  },
  {
    company: "Freelance",
    role: "Freelance projects",
    dates: "2024 – Present",
    bullets: ["Mr. Valuator.", "Heart to Help."],
  },
]

const TIMELINE: TimelineEntry[] = ROLES.map((role) => ({
  title: role.company,
  content: (
    <div className="space-y-3">
      <p className="font-mono text-xs text-muted-foreground">{role.dates}</p>
      <p className="font-sans text-base leading-7 text-foreground">
        {role.role}
        {role.place ? `, ${role.place}` : ""}
      </p>
      <ul className="list-disc space-y-2 pl-5 font-sans text-sm leading-7 text-foreground/90">
        {role.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </div>
  ),
}))

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-8"
      aria-labelledby="experience-heading"
    >
      <header className="max-w-[38rem]">
        <p className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
          Experience
        </p>
        <h2
          id="experience-heading"
          className="font-maru mt-4 text-4xl leading-[1.05] font-bold tracking-tight text-foreground sm:text-5xl"
        >
          Where I&apos;ve worked
        </h2>
      </header>
      <div className="mt-4">
        <Timeline data={TIMELINE} />
      </div>
    </section>
  )
}
