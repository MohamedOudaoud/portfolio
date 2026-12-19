import type { Metadata } from "next";
import { getPathname } from "@/i18n/navigation";
import { type Locale, routing } from "@/i18n/routing";
import { site, siteUrl } from "./site";

/** Open Graph locale codes for each site locale. */
const ogLocales = { en: "en_US", fr: "fr_FR" } satisfies Record<Locale, string>;

/** Size of every generated social image (the 1.91:1 card all networks accept). */
export const ogImageSize = { width: 1200, height: 630 } as const;

/**
 * Site path of `pathname` in `locale`: `/projects/x` stays as is in English
 * and becomes `/fr/projects/x` in French.
 */
export function localizedPath(pathname: string, locale: Locale) {
  return getPathname({ href: pathname, locale });
}

/** Absolute URL of `pathname` in `locale`. The English home is the bare origin. */
export function localizedUrl(pathname: string, locale: Locale) {
  const path = localizedPath(pathname, locale);
  return path === "/" ? siteUrl : `${siteUrl}${path}`;
}

/** Canonical URL plus one hreflang link per locale, and English as `x-default`. */
export function localizedAlternates(pathname: string, locale: Locale): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = localizedUrl(pathname, l);
  languages["x-default"] = localizedUrl(pathname, routing.defaultLocale);
  return { canonical: localizedUrl(pathname, locale), languages };
}

type PageMetadataInput = {
  locale: Locale;
  /** Locale-less path of the page, e.g. `/` or `/projects/<slug>`. */
  pathname: string;
  /** Full title for `<title>` and social cards (the layout template is bypassed). */
  title: string;
  description: string;
  /** Alt text of the page's generated social image. */
  imageAlt: string;
  type?: "website" | "article";
};

/**
 * Metadata of an indexable page: title, description, canonical + hreflang,
 * Open Graph and Twitter cards. The social image is the `opengraph-image`
 * route colocated with the page; it is linked explicitly so English URLs
 * never carry the `/en` prefix (which would cost crawlers a redirect).
 */
export function pageMetadata({
  locale,
  pathname,
  title,
  description,
  imageAlt,
  type = "website",
}: PageMetadataInput): Metadata {
  const url = localizedUrl(pathname, locale);
  const base = localizedPath(pathname, locale);
  const image = {
    url: `${base === "/" ? "" : base}/opengraph-image`,
    ...ogImageSize,
    alt: imageAlt,
    type: "image/png",
  };

  return {
    title: { absolute: title },
    description,
    alternates: localizedAlternates(pathname, locale),
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: site.name,
      locale: ogLocales[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
