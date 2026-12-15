import type { Locale } from "@/i18n/routing";
import type { ExperienceItem, Localized } from "./types";

// TODO: replace with your real experience (internships, freelance, club roles).
// Keep the same order in both languages: most recent first.
const experience = {
  en: [
    {
      role: "TODO: role",
      organization: "TODO: company or club",
      location: "TODO: city",
      start: "2026-07",
      end: "2026-08",
      summary: "TODO: one sentence on the team and what you worked on.",
      highlights: [
        "TODO: an outcome you are proud of, with a number if you have one.",
        "TODO: a technical decision you made and why.",
      ],
      stack: ["Spring Boot", "React"],
    },
  ],
  fr: [
    {
      role: "TODO : poste",
      organization: "TODO : entreprise ou club",
      location: "TODO : ville",
      start: "2026-07",
      end: "2026-08",
      summary: "TODO : une phrase sur l’équipe et sur votre travail.",
      highlights: [
        "TODO : un résultat dont vous êtes fier, chiffré si possible.",
        "TODO : un choix technique que vous avez fait, et pourquoi.",
      ],
      stack: ["Spring Boot", "React"],
    },
  ],
} satisfies Localized<ExperienceItem[]>;

export function getExperience(locale: Locale): ExperienceItem[] {
  return experience[locale];
}
