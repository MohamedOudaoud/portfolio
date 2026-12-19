import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { projectFrontmatterSchema } from "./projects";

// `cacheLife` only works inside Next; the loader's caching is irrelevant here.
vi.mock("next/cache", () => ({ cacheLife: () => {} }));

const valid = {
  title: "Booking app",
  summary: "Room booking for a student club.",
  date: "2026-03",
  role: "Full-stack developer",
  context: "school",
  stack: ["Spring Boot", "React"],
  order: 1,
};

describe("projectFrontmatterSchema", () => {
  it("accepts valid frontmatter and defaults `featured` to false", () => {
    const result = projectFrontmatterSchema.parse(valid);
    expect(result).toEqual({ ...valid, featured: false });
  });

  it("accepts optional links, cover and a full date", () => {
    const input = {
      ...valid,
      date: "2026-03-14",
      featured: true,
      cover: "/images/projects/booking/cover.png",
      repo: "https://github.com/someone/booking",
      demo: "https://booking.example.com",
    };
    expect(projectFrontmatterSchema.parse(input)).toEqual(input);
  });

  it("turns a YAML date (parsed as a Date) back into a string", () => {
    const result = projectFrontmatterSchema.parse({ ...valid, date: new Date("2026-03-14") });
    expect(result.date).toBe("2026-03-14");
  });

  it.each([
    ["a missing title", { title: undefined }],
    ["an empty stack", { stack: [] }],
    ["an unknown context", { context: "work" }],
    ["a summary over 220 characters", { summary: "x".repeat(221) }],
    ["a malformed date", { date: "March 2026" }],
    ["an impossible month", { date: "2026-13" }],
    ["a non-integer order", { order: 1.5 }],
    ["a relative cover path", { cover: "images/cover.png" }],
    ["an invalid repo URL", { repo: "github.com/someone" }],
    ["an unknown key", { tags: ["web"] }],
  ])("rejects %s", (_label, patch) => {
    expect(projectFrontmatterSchema.safeParse({ ...valid, ...patch }).success).toBe(false);
  });
});

describe("project loader", () => {
  let root: string;

  beforeEach(async () => {
    root = await mkdtemp(path.join(tmpdir(), "portfolio-projects-"));
    // The loader resolves `content/projects` from the working directory when imported.
    vi.spyOn(process, "cwd").mockReturnValue(root);
    vi.resetModules();
  });

  afterEach(async () => {
    await rm(root, { recursive: true, force: true });
  });

  async function addProject(slug: string, locale: string, frontmatter: Record<string, unknown>) {
    const dir = path.join(root, "content", "projects", slug);
    await mkdir(dir, { recursive: true });
    const yaml = Object.entries(frontmatter)
      .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
      .join("\n");
    await writeFile(path.join(dir, `${locale}.mdx`), `---\n${yaml}\n---\n\nBody of ${slug}.\n`);
  }

  async function addBilingual(slug: string, frontmatter: Record<string, unknown>) {
    await addProject(slug, "en", { ...valid, title: `${slug} (en)`, ...frontmatter });
    await addProject(slug, "fr", { ...valid, title: `${slug} (fr)`, ...frontmatter });
  }

  const loadModule = () => import("./projects");

  it("sorts by `order`, then by most recent date", async () => {
    await addBilingual("older", { order: 2, date: "2025-01" });
    await addBilingual("first", { order: 1, date: "2024-05" });
    await addBilingual("newer", { order: 2, date: "2026-03-01" });

    const { getAllProjects, getProjectSlugs } = await loadModule();
    expect((await getAllProjects("en")).map((p) => p.slug)).toEqual(["first", "newer", "older"]);
    expect((await getAllProjects("fr")).map((p) => p.slug)).toEqual(["first", "newer", "older"]);
    expect(await getProjectSlugs()).toEqual(["first", "newer", "older"]);
  });

  it("reads each locale from its own file and keeps the body out of lists", async () => {
    await addBilingual("booking", {});

    const { getAllProjects, getProject } = await loadModule();
    const [summary] = await getAllProjects("fr");
    expect(summary).toMatchObject({ slug: "booking", locale: "fr", title: "booking (fr)" });
    expect(summary).not.toHaveProperty("body");

    const project = await getProject("en", "booking");
    expect(project?.title).toBe("booking (en)");
    expect(project?.body.trim()).toBe("Body of booking.");
    expect(await getProject("en", "missing")).toBeNull();
  });

  it("filters featured projects and finds neighbours without wrapping", async () => {
    await addBilingual("one", { order: 1, featured: true });
    await addBilingual("two", { order: 2 });
    await addBilingual("three", { order: 3, featured: true });

    const { getAdjacentProjects, getFeaturedProjects } = await loadModule();
    expect((await getFeaturedProjects("en")).map((p) => p.slug)).toEqual(["one", "three"]);

    const first = await getAdjacentProjects("en", "one");
    expect([first.previous?.slug ?? null, first.next?.slug ?? null]).toEqual([null, "two"]);
    const last = await getAdjacentProjects("en", "three");
    expect([last.previous?.slug ?? null, last.next?.slug ?? null]).toEqual(["two", null]);
    expect(await getAdjacentProjects("en", "unknown")).toEqual({ previous: null, next: null });
  });

  it("fails when a project is missing a locale", async () => {
    await addProject("english-only", "en", valid);

    const { getAllProjects } = await loadModule();
    await expect(getAllProjects("en")).rejects.toThrow(
      "Missing content/projects/english-only/fr.mdx",
    );
  });

  it("fails on invalid frontmatter and names the file", async () => {
    await addBilingual("good", {});
    await addProject("broken", "en", { ...valid, context: "work" });
    await addProject("broken", "fr", valid);

    const { getAllProjects } = await loadModule();
    await expect(getAllProjects("en")).rejects.toThrow(
      /Invalid frontmatter in content\/projects\/broken\/en\.mdx[\s\S]*context/,
    );
  });

  it("fails on a folder name that is not kebab-case", async () => {
    await addBilingual("Not_Kebab", {});

    const { getAllProjects } = await loadModule();
    await expect(getAllProjects("en")).rejects.toThrow('Invalid project folder "Not_Kebab"');
  });

  it("loads the real content of the site", async () => {
    vi.mocked(process.cwd).mockRestore();
    const { getAllProjects } = await loadModule();
    const [en, fr] = await Promise.all([getAllProjects("en"), getAllProjects("fr")]);
    expect(en.length).toBeGreaterThan(0);
    expect(fr.map((p) => p.slug)).toEqual(en.map((p) => p.slug));
  });
});
