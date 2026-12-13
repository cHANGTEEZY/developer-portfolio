import { GlassButton } from "@/components/liquid-glass";
import { siteConfig } from "@/lib/site";

export function HeroCopy() {
  return (
    <div className="max-w-xl">
      <p className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
        Kathmandu
      </p>
      <h1 className="mt-3 font-maru text-3xl leading-[1.05] font-bold tracking-tight text-balance text-foreground sm:text-5xl">
        Full-stack and mobile software engineer
      </h1>
      <p className="mt-4 max-w-[36rem] font-sans text-sm leading-7 text-muted-foreground sm:text-base">
        In Kathmandu. About 3 years building React, React Native (Expo),
        TypeScript, and Node/Hono products.
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        <GlassButton asChild material="tinted" size="sm">
          <a href="#projects">View projects</a>
        </GlassButton>
        {/* TODO: add public/resume.pdf. The file is not in the repo yet. */}
        <GlassButton asChild size="sm">
          <a href="/resume.pdf">Download resume</a>
        </GlassButton>
        <GlassButton asChild size="sm">
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </GlassButton>
      </div>
    </div>
  );
}
