import type { Locale } from "@/i18n/routing";
import type { Certification, Localized } from "./types";

// TODO: add certifications or achievements (hackathons, competitions, MOOCs).
// Leave both lists empty to hide the section on the home page.
const certifications = {
  en: [],
  fr: [],
} satisfies Localized<Certification[]>;

export function getCertifications(locale: Locale): Certification[] {
  return certifications[locale];
}
