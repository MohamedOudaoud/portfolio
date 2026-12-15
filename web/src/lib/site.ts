/**
 * Site-wide constants. Personal content (bio, projects, …) lives in `src/content`
 * from Phase 4; this file only holds identity and links used by the layout.
 */
export const site = {
  name: "Mohamed Oudaoud",
  initials: "MO",
  // TODO: replace with your real profile URLs and the email you want to show.
  links: {
    github: "https://github.com/TODO",
    linkedin: "https://www.linkedin.com/in/TODO",
    email: "TODO@example.com",
  },
  // TODO: update once the public GitHub repo exists.
  sourceUrl: "https://github.com/TODO/portfolio",
} as const;

/** Anchors of the home page sections, in display order. */
export const sectionIds = ["about", "projects", "experience", "skills", "contact"] as const;
export type SectionId = (typeof sectionIds)[number];
