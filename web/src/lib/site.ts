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

/**
 * Public origin of the site, without a trailing slash: the single source for
 * canonical URLs, hreflang links, the sitemap and social images.
 *
 * `NEXT_PUBLIC_SITE_URL` wins (set it in Vercel once the domain is known);
 * Vercel's production hostname is the fallback, then the local dev server.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/+$/, "");

/** Anchors of the home page sections, in display order. */
export const sectionIds = ["about", "projects", "experience", "skills", "contact"] as const;
export type SectionId = (typeof sectionIds)[number];
