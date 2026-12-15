import { getLocale, getTranslations } from "next-intl/server";
import { ProjectBody } from "@/components/mdx/project-body";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Link } from "@/i18n/navigation";
import { getAllProjects, getProject } from "@/lib/projects";
import { sectionIds } from "@/lib/site";

// TEMPORARY home page. The design system is reviewed at /design; this page
// only exercises the content layer (Phase 4). The real home sections replace
// this file in Phase 5.

export default async function Home() {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);
  const projects = await getAllProjects(locale);
  const first = projects[0] && (await getProject(locale, projects[0].slug));

  return (
    <>
      <Container className="py-24 sm:py-32">
        <h1 className="max-w-3xl text-title font-semibold text-balance">
          {t("home.placeholderTitle")}
        </h1>
        <p className="mt-4 max-w-xl text-lead text-muted">
          {t.rich("home.placeholderBody", {
            link: (chunks) => (
              <Link
                href="/design"
                className="text-accent underline underline-offset-4 hover:text-accent-strong"
              >
                {chunks}
              </Link>
            ),
          })}
        </p>
      </Container>

      <Section id="projects" title={t("nav.projects")} className="py-10 sm:py-12">
        <ol className="divide-y divide-border border-y border-border">
          {projects.map((project) => (
            <li key={project.slug} className="flex flex-wrap items-baseline gap-x-4 py-4">
              <span className="font-medium">{project.title}</span>
              <span className="text-small text-muted">
                {project.date} · {project.stack.join(", ")}
                {project.featured ? " · ★" : ""}
              </span>
            </li>
          ))}
        </ol>
        {first && (
          <article className="mt-16 max-w-2xl">
            <h2 className="text-heading font-semibold">{first.title}</h2>
            <ProjectBody source={first.body} />
          </article>
        )}
      </Section>

      {sectionIds
        .filter((id) => id !== "projects")
        .map((id) => (
          <Section key={id} id={id} title={t(`nav.${id}`)} className="py-10 sm:py-12" />
        ))}
    </>
  );
}
