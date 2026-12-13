"use client";

import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="flex items-start justify-between gap-4 px-6 py-2 sm:items-center sm:px-0">
      <Link
        href="/"
        className="font-maru inline-flex shrink-0 items-center gap-2 text-lg font-bold tracking-tight text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
        aria-label="Sushank Gurung, home"
      >
        Sushank Gurung
      </Link>
      <div className="flex max-w-[14rem] flex-col items-end gap-1 text-right sm:max-w-sm">
        <p className="font-sans text-xs leading-snug text-foreground sm:text-sm">
          Open to full-time Software Engineer roles (remote or Kathmandu)
        </p>
        <p className="font-sans text-[11px] leading-snug text-muted-foreground">
          Freelance work still available
        </p>
      </div>
    </nav>
  );
};

export default Navbar;
