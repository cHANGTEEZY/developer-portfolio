"use client";

import Link from "next/link";

import { GlassButton } from "@/components/liquid-glass";
import { siteConfig } from "@/lib/site";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between gap-4 px-6 py-2 sm:px-0">
      <Link
        href="/"
        className="font-maru inline-flex shrink-0 items-center gap-2 text-lg font-bold tracking-tight text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
        aria-label="Sushank Gurung, home"
      >
        Sushank Gurung
      </Link>
      <GlassButton asChild size="sm"><a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">Contact me</a></GlassButton>
    </nav>
  );
};

export default Navbar;
