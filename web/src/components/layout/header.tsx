import Link from "next/link";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";
import { MobileNav } from "./mobile-nav";
import { navItems } from "./nav-items";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/75 backdrop-blur-md">
      <Container className="relative flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-md font-medium"
          aria-label={`${site.name}, home`}
        >
          <span
            aria-hidden
            className="grid size-8 place-items-center rounded-lg border border-border-strong bg-surface font-mono text-xs text-accent transition-colors group-hover:border-accent"
          >
            {site.initials}
          </span>
          <span className="hidden sm:inline">{site.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="rounded-full px-3.5 py-2 text-sm text-muted transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          {/* Locale switcher lands here in Phase 3. */}
          <ThemeToggle />
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
