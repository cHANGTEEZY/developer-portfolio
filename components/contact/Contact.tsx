import { siteConfig } from "@/lib/site"

const links = [
  { href: `mailto:${siteConfig.email}`, label: "Email", external: false },
  { href: siteConfig.linkedinUrl, label: "LinkedIn", external: true },
  { href: siteConfig.whatsappUrl, label: "WhatsApp", external: true },
  { href: siteConfig.githubUrl, label: "GitHub", external: true },
] as const

const Contact = () => {
  return (
    <section className="border-b border-muted pb-10" aria-labelledby="contact-heading">
      <div className="flex flex-col items-center gap-2 text-center">
        <span className="font-mono text-xs text-muted-foreground">CONTACT</span>
        <h2
          id="contact-heading"
          className="font-maru text-2xl font-bold tracking-tight sm:text-3xl"
        >
          Open to full-time roles
        </h2>
        <p className="mt-1 max-w-[48ch] font-sans text-sm leading-relaxed text-muted-foreground">
          Remote or Kathmandu. Email, LinkedIn, WhatsApp, or GitHub.
        </p>
      </div>
      <ul className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              {...(link.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="inline-flex rounded-full border border-border px-4 py-2 font-mono text-xs text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Contact
