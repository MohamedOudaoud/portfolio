import type { Locale } from "@/i18n/routing";

/**
 * Shapes of the personal content shown on the site.
 *
 * Each content file exports a `Record<Locale, …>` checked with `satisfies`, so
 * forgetting the French (or English) version is a type error. Dates are ISO
 * strings (`"2025-07"` or `"2025-07-14"`) and are formatted at render time with
 * next-intl, never parsed at module scope.
 */
export type Localized<T> = Record<Locale, T>;

/** `"YYYY-MM"` or `"YYYY-MM-DD"`. */
export type IsoDate = `${number}-${number}` | `${number}-${number}-${number}`;

export type Profile = {
  /** One-line positioning under the name. Use U+2011 (non-breaking hyphen) in "Full‑stack". */
  headline: string;
  /** What the visitor can hire me for right now. */
  status: string;
  location: string;
  /** Short paragraphs, rendered in order. */
  bio: string[];
  /** Label/value pairs shown next to the bio. */
  facts: { label: string; value: string }[];
};

export type ExperienceItem = {
  role: string;
  organization: string;
  url?: string;
  location: string;
  start: IsoDate;
  /** Omitted while the position is ongoing. */
  end?: IsoDate;
  summary: string;
  highlights: string[];
  stack: string[];
};

export type SkillGroup = {
  id: "backend" | "frontend" | "ai" | "devops";
  label: string;
  /** Technology names are not translated; they are shared between locales. */
  items: readonly string[];
};

export type EducationItem = {
  degree: string;
  school: string;
  location: string;
  start: IsoDate;
  end?: IsoDate;
  details?: string;
};

export type Certification = {
  name: string;
  issuer: string;
  date: IsoDate;
  url?: string;
};
