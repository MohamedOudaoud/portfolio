import { locale as rootLocale } from "next/root-params";
import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

/**
 * Per-request next-intl configuration. The locale comes from the `[locale]`
 * root segment via `next/root-params`, which keeps every page statically
 * renderable under Cache Components.
 */
export default getRequestConfig(async ({ locale: explicitLocale }) => {
  const requested = explicitLocale ?? (await rootLocale());
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;

  return {
    locale,
    timeZone: "Africa/Casablanca",
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
