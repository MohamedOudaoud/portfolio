"use client";

import NextLink from "next/link";
import { useLocale } from "next-intl";
import { buttonVariants } from "@/components/ui/button";
import { getPathname, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

type LocaleSwitcherProps = {
  /** The other language's name, written in that language ("Français", "English"). */
  target: string;
  title: string;
};

/**
 * Links to the current page in the other language. The visible text is the
 * accessible name, marked with its own `lang` so screen readers pronounce it.
 *
 * The href is built with `getPathname` rather than next-intl's `<Link locale>`,
 * which always adds the prefix (`/en/…`) and costs a redirect back to `/…`.
 */
export function LocaleSwitcher({ target, title }: LocaleSwitcherProps) {
  const locale = useLocale();
  const pathname = usePathname();
  const other = routing.locales.find((l) => l !== locale) ?? routing.defaultLocale;

  return (
    <NextLink
      href={getPathname({ href: pathname, locale: other })}
      lang={other}
      hrefLang={other}
      title={title}
      className={buttonVariants({ variant: "ghost", size: "sm", className: "h-11" })}
    >
      {target}
    </NextLink>
  );
}
