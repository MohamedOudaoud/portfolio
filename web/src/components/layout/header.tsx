import { getTranslations } from "next-intl/server";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Container } from "@/components/ui/container";
import { Link } from "@/i18n/navigation";
import { sectionIds, site } from "@/lib/site";
import { DesktopNav } from "./desktop-nav";
import { LocaleSwitcher } from "./locale-switcher";
import { MobileNav, type NavItem } from "./mobile-nav";

export async function Header() {
  const t = await getTranslations();
  // Hrefs point at the home page so the nav also works from other pages.
  const items: NavItem[] = sectionIds.map((id) => ({
    id,
    href: `/#${id}`,
    label: t(`nav.${id}`),
  }));

  return (
    // Named so page transitions slide the content, never the header.
    <header
      className="sticky top-0 z-50 border-b border-border bg-background"
      style={{ viewTransitionName: "site-header" }}
    >
      <Container className="relative flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          // Header links all lead home: from a case study, slide back.
          transitionTypes={["nav-back"]}
          className="flex min-h-11 items-center font-semibold tracking-tight"
          aria-label={t("nav.home", { name: site.name })}
        >
          {site.name}
        </Link>

        <DesktopNav items={items} label={t("nav.label")} />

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
