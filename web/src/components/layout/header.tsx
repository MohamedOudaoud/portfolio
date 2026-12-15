import Link from "next/link";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";
import { MobileNav } from "./mobile-nav";
import { navItems } from "./nav-items";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <Container className="relative flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex min-h-11 items-center font-semibold tracking-tight"
          aria-label={`${site.name}, home`}
        >
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="flex min-h-11 items-center px-3 text-small text-muted transition-colors hover:text-foreground"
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
