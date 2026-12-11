"use client";

import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

import { GlassButton } from "@/components/liquid-glass";
import { siteConfig } from "@/lib/site";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-2 sm:px-0">
      <Link
        href="/"
        className="font-maru inline-flex items-center gap-2 text-lg font-bold tracking-tight text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
        aria-label="Sushank Gurung, home"
      >
        Sushank Gurung
      </Link>
      <div className="flex flex-col items-end gap-2">
        <h2 className="text-sm">Available for freelance</h2>
        <GlassButton
          asChild
          size="sm"
          icon={<HugeiconsIcon icon={ArrowUpRight01Icon} size={14} />}
        >
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Let&apos;s Talk
          </a>
        </GlassButton>
      </div>
    </nav>
  );
};

export default Navbar;
