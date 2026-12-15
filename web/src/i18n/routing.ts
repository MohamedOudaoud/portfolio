import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "fr"],
  defaultLocale: "en",
  // English lives at `/`, French at `/fr`.
  localePrefix: "as-needed",
  // Never redirect on Accept-Language or a cookie: a link sent to a recruiter
  // must always open in the language it was shared in.
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];
