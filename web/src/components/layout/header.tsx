import { getTranslations } from "next-intl/server";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Container } from "@/components/ui/container";
import { Link } from "@/i18n/navigation";
import { sectionIds, site } from "@/lib/site";
import { LocaleSwitcher } from "./locale-switcher";
import { MobileNav, type NavItem } from "./mobile-nav";

export async function Header() {
  const t = await getTranslations();
  // Hrefs point at the home page so the nav also works from other pages.
  const items: NavItem[] = sectionIds.map((id) => ({
    href: `/#${id}`,
    label: t(`nav.${id}`),
  }));

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <Container className="relative flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex min-h-11 items-center font-semibold tracking-tight"
          aria-label={t("nav.home", { name: site.name })}
        >
          {site.name}
        </Link>

        <nav aria-label={t("nav.label")} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex min-h-11 items-center px-3 text-small text-muted transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <LocaleSwitcher target={t("localeSwitcher.target")} title={t("localeSwitcher.label")} />
          <ThemeToggle label={t("theme.toggle")} />
          <MobileNav
            items={items}
            navLabel={t("nav.mobileLabel")}
            openLabel={t("nav.openMenu")}
            closeLabel={t("nav.closeMenu")}
          />
        </div>
      </Container>
    </header>
  );
}
