import type { Locale } from "@/i18n/routing";
import type { EducationItem, Localized } from "./types";

// TODO: check the dates and add earlier education (prépa / CP, baccalauréat).
// Most recent first, same order in both languages.
const education = {
  en: [
    {
      degree: "Engineering degree, Software Engineering (4th year)",
      school: "ENSA Agadir",
      location: "Agadir, Morocco",
      start: "2023-09",
      end: "2028-07",
      details: "TODO: relevant courses or a notable project.",
    },
  ],
  fr: [
    {
      degree: "Cycle ingénieur, génie logiciel (4e année)",
      school: "ENSA Agadir",
      location: "Agadir, Maroc",
      start: "2023-09",
      end: "2028-07",
      details: "TODO : cours marquants ou projet notable.",
    },
  ],
} satisfies Localized<EducationItem[]>;

export function getEducation(locale: Locale): EducationItem[] {
  return education[locale];
}
