import Link from "next/link";

import { MobileMenu } from "@/components/mobile-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { ButtonLink } from "@/components/ui";
import { NAV, PROFILE } from "@/content/site";

export function Monogram() {
  return (
    <span
      aria-hidden="true"
      className="flex size-8 items-center justify-center rounded-[10px] bg-[#0f766e] font-mono text-[13px] font-semibold text-white transition-transform duration-300 ease-spring group-hover:-rotate-6"
    >
      {PROFILE.initials}
    </span>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-bg/80 backdrop-blur-md">
      <div className="wrap flex h-16 items-center gap-6 max-sm:gap-2.5">
        <Link href="/" className="group flex items-center gap-2.5 text-[17px] font-semibold">
          <Monogram />
          <span className="max-sm:hidden">{PROFILE.name}</span>
          <span className="sm:hidden">{PROFILE.shortName}</span>
        </Link>
        <nav aria-label="Main" className="flex gap-6 text-sm text-muted max-md:hidden">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link hover:text-text">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex-1" />
        <MobileMenu />
        <ThemeToggle />
        <ButtonLink href="/#contact" size="md" className="h-11">
          Let&apos;s talk
        </ButtonLink>
      </div>
      <div className="progress" aria-hidden="true" />
    </header>
  );
}
