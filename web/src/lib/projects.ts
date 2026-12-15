import "server-only";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { cacheLife } from "next/cache";
import { z } from "zod";
import { type Locale, routing } from "@/i18n/routing";

/**
 * Projects live in `content/projects/<slug>/<locale>.mdx`, one file per
 * language. Frontmatter is validated with zod when the site is built: a typo,
 * a missing field or a project that exists in one language only fails the
 * build with a message naming the file.
 */
const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// YAML turns an unquoted `2026-03-14` into a Date: bring it back to a string.
const isoDate = z.preprocess(
  (value) => (value instanceof Date ? value.toISOString().slice(0, 10) : value),
  z.string().regex(/^\d{4}-(0[1-9]|1[0-2])(-\d{2})?$/, "Use YYYY-MM or YYYY-MM-DD"),
);

export const projectContexts = [
  "school",
  "personal",
  "internship",
  "hackathon",
  "freelance",
] as const;

export const projectFrontmatterSchema = z.strictObject({
  title: z.string().min(1),
  /** One or two sentences for cards and meta descriptions. */
  summary: z.string().min(1).max(220),
  /** When the project was finished (or last worked on). */
  date: isoDate,
  role: z.string().min(1),
  /** Translated in the UI from these keys. */
  context: z.enum(projectContexts),
  stack: z.array(z.string().min(1)).min(1),
  featured: z.boolean().default(false),
  /** Lower comes first. */
  order: z.number().int(),
  /** Path under `public/`, e.g. `/images/projects/<slug>/cover.png`. */
  cover: z.string().startsWith("/").optional(),
  repo: z.url().optional(),
  demo: z.url().optional(),
});

export type ProjectFrontmatter = z.infer<typeof projectFrontmatterSchema>;
export type ProjectContext = ProjectFrontmatter["context"];

export type ProjectSummary = ProjectFrontmatter & { slug: string; locale: Locale };
export type Project = ProjectSummary & {
  /** Raw MDX, rendered with `ProjectBody`. */
  body: string;
};

/** Frontmatter and body kept apart, so lists never carry the MDX source. */
type ProjectEntry = { summary: ProjectSummary; body: string };

function compareEntries(a: ProjectEntry, b: ProjectEntry) {
  // `order` first, then the most recent date.
  return a.summary.order - b.summary.order || b.summary.date.localeCompare(a.summary.date);
}

async function readProjectFile(slug: string, locale: Locale): Promise<ProjectEntry> {
  const relative = `content/projects/${slug}/${locale}.mdx`;
  let raw: string;
  try {
    raw = await readFile(path.join(PROJECTS_DIR, slug, `${locale}.mdx`), "utf8");
  } catch {
    throw new Error(`Missing ${relative}: every project needs one file per locale.`);
  }

  const { data, content } = matter(raw);
  const result = projectFrontmatterSchema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid frontmatter in ${relative}:\n${z.prettifyError(result.error)}`);
  }
  return { summary: { ...result.data, slug, locale }, body: content };
}

/** Reads and validates every project once per build. */
async function loadProjects(): Promise<Record<Locale, ProjectEntry[]>> {
  "use cache";
  cacheLife("max");

  const entries = await readdir(PROJECTS_DIR, { withFileTypes: true });
  const slugs = entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name);

  for (const slug of slugs) {
    if (!SLUG.test(slug)) {
      throw new Error(`Invalid project folder "${slug}": use lowercase kebab-case.`);
    }
  }

  const byLocale = {} as Record<Locale, ProjectEntry[]>;
  for (const locale of routing.locales) {
    const projects = await Promise.all(slugs.map((slug) => readProjectFile(slug, locale)));
    byLocale[locale] = projects.sort(compareEntries);
  }
  return byLocale;
}

/** Every project slug, for `generateStaticParams`. */
export async function getProjectSlugs(): Promise<string[]> {
  const projects = await loadProjects();
  return projects[routing.defaultLocale].map(({ summary }) => summary.slug);
}

/** All projects in a locale, sorted by `order` then most recent. */
export async function getAllProjects(locale: Locale): Promise<ProjectSummary[]> {
  const projects = await loadProjects();
  return projects[locale].map(({ summary }) => summary);
}

export async function getFeaturedProjects(locale: Locale): Promise<ProjectSummary[]> {
  return (await getAllProjects(locale)).filter((project) => project.featured);
}

/** One project with its MDX body, or `null` if the slug does not exist. */
export async function getProject(locale: Locale, slug: string): Promise<Project | null> {
  const projects = await loadProjects();
  const entry = projects[locale].find(({ summary }) => summary.slug === slug);
  return entry ? { ...entry.summary, body: entry.body } : null;
}

/**
 * The projects before and after `slug` in the list order, for the
 * previous/next links at the bottom of a case study. No wrap-around.
 */
export async function getAdjacentProjects(
  locale: Locale,
  slug: string,
): Promise<{ previous: ProjectSummary | null; next: ProjectSummary | null }> {
  const projects = await getAllProjects(locale);
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return { previous: projects[index - 1] ?? null, next: projects[index + 1] ?? null };
}
