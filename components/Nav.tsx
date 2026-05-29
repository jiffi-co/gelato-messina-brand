import * as React from "react";
import { Logo } from "./Logo";
import { Button } from "./Button";

/**
 * Messina Nav — cream bar, cocoa wordmark, Poppins links in caps.
 * Mirrors the real site's primary destinations.
 */
const defaultLinks = [
  { label: "Flavours", href: "#" },
  { label: "Specials", href: "#" },
  { label: "Gelato Cakes", href: "#" },
  { label: "Find a Store", href: "#" },
  { label: "News", href: "#" },
];

export interface NavProps {
  links?: { label: string; href: string }[];
  className?: string;
}

export function Nav({ links = defaultLinks, className = "" }: NavProps) {
  return (
    <header
      className={`bg-[var(--brand-bg-default)] border-b border-[var(--brand-border-default)] ${className}`}
    >
      <nav className="mx-auto max-w-6xl flex items-center justify-between gap-6 px-6 py-4">
        <Logo colour="cocoa" height={28} />
        <ul className="hidden md:flex items-center gap-7 list-none m-0 p-0">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="font-[Poppins] text-sm font-medium uppercase tracking-wide no-underline text-[var(--brand-text-primary)] hover:text-[var(--brand-accent-secondary)]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <Button variant="primary" className="px-4 py-2 text-xs">
          Get the app
        </Button>
      </nav>
    </header>
  );
}

export default Nav;
