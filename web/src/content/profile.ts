import type { Locale } from "@/i18n/routing";
import { site } from "@/lib/site";
import type { Localized, Profile } from "./types";

// TODO: replace the placeholder bio and facts with your own words (Phase 14).
const profile = {
  en: {
    headline: "Full‑stack Engineer · Spring Boot & React · AI‑curious",
    status: "Looking for a PFA internship, summer 2027",
    // TODO: confirm the city you want to show.
    location: "Agadir, Morocco",
    bio: [
      "TODO: two or three sentences on who you are and what you build.",
      "TODO: what you are learning now and what kind of team you want to join.",
    ],
    facts: [
      { label: "School", value: "ENSA Agadir, Software Engineering" },
      { label: "Year", value: "4th year" },
      { label: "Languages", value: "TODO" },
    ],
  },
  fr: {
    headline: "Ingénieur full‑stack · Spring Boot & React · curieux d’IA",
    status: "À la recherche d’un stage PFA, été 2027",
    location: "Agadir, Maroc",
    bio: [
      "TODO : deux ou trois phrases sur qui vous êtes et ce que vous construisez.",
      "TODO : ce que vous apprenez en ce moment et le type d’équipe que vous visez.",
    ],
    facts: [
      { label: "École", value: "ENSA Agadir, génie logiciel" },
      { label: "Année", value: "4e année" },
      { label: "Langues", value: "TODO" },
    ],
  },
} satisfies Localized<Profile>;

/** Profile text for a locale, plus the identity and links shared with the layout. */
export function getProfile(locale: Locale) {
  return { ...profile[locale], name: site.name, links: site.links };
}
