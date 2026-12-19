import { ArrowLeft, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getFormatter, getTranslations } from "next-intl/server";
import { GitHubIcon } from "@/components/icons/brand-icons";
import { PageTransition } from "@/components/motion/page-transition";
import { ProjectBody } from "@/components/mdx/project-body";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { formatMonth } from "@/lib/dates";
import {
  getAdjacentProjects,
  getProject,
  getProjectSlugs,
  type ProjectSummary,
} from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type Props = PageProps<"/[locale]/projects/[slug]">;

/** Every project in every locale (the locale comes from the layout's params). */
export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

/** Resolves the route params to a project, or renders the localized 404. */
async function loadProject(params: Props["params"]) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const project = await getProject(locale, slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await loadProject(params);
  const title = `${project.title} · ${site.name}`;
  return pageMetadata({
    locale: project.locale,
    pathname: `/projects/${project.slug}`,
    title,
    description: project.summary,
    imageAlt: title,
    type: "article",
  });
}

export default async function ProjectPage({ params }: Props) {
  const project = await loadProject(params);
  const [t, tProjects, format, siblings] = await Promise.all([
    getTranslations("project"),
    getTranslations("projects"),
    getFormatter(),
    getAdjacentProjects(project.locale, project.slug),
  ]);

  const meta = [
    { label: t("role"), value: project.role },
    { label: t("context"), value: tProjects(`context.${project.context}`) },
    { label: t("date"), value: formatMonth(format, project.date) },
  ];

  return (
    <PageTransition>
      <Container className="pt-6 pb-16 sm:pt-10 sm:pb-24">
        <Link
          href="/#projects"
          transitionTypes={["nav-back"]}
          className="-ml-1 inline-flex min-h-11 items-center gap-1.5 px-1 text-small text-muted hover:text-foreground [&_svg]:size-4"
        >
          <ArrowLeft aria-hidden />
          {t("back")}
        </Link>

        <article className="mt-6 sm:mt-10">
          <header>
            <h1 className="max-w-3xl text-title font-semibold text-balance">{project.title}</h1>
            <p className="mt-4 max-w-2xl text-lead text-pretty text-muted">{project.summary}</p>

            {(project.repo || project.demo) && (
              <div className="mt-8 flex flex-wrap gap-3">
                {project.repo && (
                  <ButtonLink href={project.repo} variant={project.demo ? "secondary" : "primary"}>
                    <GitHubIcon aria-hidden />
                    {t("code")}
                  </ButtonLink>
                )}
                {project.demo && (
                  <ButtonLink href={project.demo}>
                    <ExternalLink aria-hidden />
                    {t("demo")}
                  </ButtonLink>
                )}
              </div>
            )}

            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 border-y border-border py-6 lg:grid-cols-[1fr_1fr_1fr_1.5fr]">
              {meta.map(({ label, value }, i) => (
                <div key={label} className={cn(i === 0 && "col-span-2 sm:col-span-1")}>
                  <dt className="text-small text-muted">{label}</dt>
                  <dd className="mt-1 text-pretty">{value}</dd>
                </div>
              ))}
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-small text-muted">{t("stack")}</dt>
                <dd className="mt-1.5">
                  <ul className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li key={tech}>
                        <Badge>{tech}</Badge>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </header>

          {project.cover && (
            <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-card bg-surface-2">
              <Image
                src={project.cover}
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 64rem, 100vw"
                className="object-cover"
              />
            </div>
          )}

          <div className="mt-4 max-w-[68ch]">
            <ProjectBody source={project.body} />
          </div>
        </article>

        {(siblings.previous || siblings.next) && (
          <nav aria-label={t("siblings")} className="mt-16 sm:mt-24">
            <ul className="grid border-t border-border sm:grid-cols-2">
              <SiblingLink project={siblings.previous} label={t("previous")} direction="previous" />
              <SiblingLink project={siblings.next} label={t("next")} direction="next" />
            </ul>
          </nav>
        )}
      </Container>
    </PageTransition>
  );
}

function SiblingLink({
  project,
  label,
  direction,
}: {
  project: ProjectSummary | null;
  label: string;
  direction: "previous" | "next";
}) {
  // Keep the grid cell so "next" stays on the right when there is no "previous".
  if (!project) return <li aria-hidden className="hidden sm:block" />;

  return (
    <li
      className={cn(
        "border-b border-border sm:border-b-0",
        direction === "next" && "sm:border-l sm:text-right",
      )}
    >
      <Link
        href={`/projects/${project.slug}`}
        rel={direction === "previous" ? "prev" : "next"}
        transitionTypes={[direction === "previous" ? "nav-back" : "nav-forward"]}
        className={cn("group block py-6 sm:py-8", direction === "previous" ? "sm:pr-8" : "sm:pl-8")}
      >
        <span className="block text-small text-muted">{label}</span>
        <span className="mt-1 block text-heading font-semibold text-balance group-hover:text-accent">
          {project.title}
        </span>
      </Link>
    </li>
  );
}
