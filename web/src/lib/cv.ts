import type { Locale } from "@/i18n/routing";
import { site } from "./site";

/**
 * The CV for a locale: a static PDF in `public/cv/`, and the file name the
 * browser saves it under (e.g. `Mohamed-Oudaoud-CV-FR.pdf`).
 */
export function getCv(locale: Locale) {
  return {
    href: `/cv/cv-${locale}.pdf`,
    filename: `${site.name.replace(/\s+/g, "-")}-CV-${locale.toUpperCase()}.pdf`,
  };
}
