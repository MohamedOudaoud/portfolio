import { Code, Mail } from "lucide-react";
import { cacheLife } from "next/cache";
import { getTranslations } from "next-intl/server";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/brand-icons";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";

/**
 * Cache Components forbids reading the clock during prerender, so the year is
 * computed in a cached function (refreshed at most yearly / on each deploy).
 */
async function currentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();
  const t = await getTranslations("footer");
  const socials = [
    { label: "GitHub", href: site.links.github, Icon: GitHubIcon },
    { label: "LinkedIn", href: site.links.linkedin, Icon: LinkedInIcon },
    { label: t("email"), href: `mailto:${site.links.email}`, Icon: Mail },
  ];

  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <p className="text-small text-muted">
          © {year} {site.name}
        </p>

        <ul className="flex items-center gap-1">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                title={label}
                className={buttonVariants({ variant: "ghost", size: "icon" })}
                {...(href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <Icon />
              </a>
            </li>
          ))}
        </ul>

        <a
          href={site.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 text-small text-muted transition-colors hover:text-foreground"
        >
          <Code aria-hidden className="size-4" />
          {t("viewSource")}
        </a>
      </Container>
    </footer>
  );
}
