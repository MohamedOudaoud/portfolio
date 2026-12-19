import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getAllProjects } from "@/lib/projects";
import { localizedUrl } from "@/lib/seo";

/**
 * Every indexable page in every locale, each entry listing its translations
 * (hreflang) so search engines pair `/x` with `/fr/x`. Prerendered at build
 * time: no clock read, project dates are their own `lastModified`.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getAllProjects(routing.defaultLocale);
  const pages: { pathname: string; lastModified?: string; priority: number }[] = [
    { pathname: "/", priority: 1 },
    ...projects.map((project) => ({
      pathname: `/projects/${project.slug}`,
      // The sitemap wants a full date: `2026-06` becomes `2026-06-01`.
      lastModified: project.date.length === 7 ? `${project.date}-01` : project.date,
      priority: 0.7,
    })),
  ];

  return pages.flatMap(({ pathname, lastModified, priority }) => {
    const languages: Record<string, string> = Object.fromEntries(
      routing.locales.map((locale) => [locale, localizedUrl(pathname, locale)]),
    );
    languages["x-default"] = localizedUrl(pathname, routing.defaultLocale);
    return routing.locales.map((locale) => ({
      url: localizedUrl(pathname, locale),
      ...(lastModified && { lastModified }),
      priority,
      alternates: { languages },
    }));
  });
}
