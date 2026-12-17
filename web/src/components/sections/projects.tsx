import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { getFormatter, getTranslations } from "next-intl/server";
import { GitHubIcon } from "@/components/icons/brand-icons";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/ui/section";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { formatYear } from "@/lib/dates";
import { getFeaturedProjects } from "@/lib/projects";
import { cn } from "@/lib/utils";

const linkClass =
  "inline-flex min-h-11 items-center gap-1.5 text-small text-accent underline-offset-4 hover:text-accent-strong hover:underline [&_svg]:size-4";

/**
 * Featured projects as rows. The title links to the case study and its hit area
 * is stretched over the whole row; Code/Demo links sit above it.
 */
export async function Projects({ locale }: { locale: Locale }) {
  const [t, format, projects] = await Promise.all([
    getTranslations("projects"),
    getFormatter(),
    getFeaturedProjects(locale),
  ]);
  const nav = await getTranslations("nav");

  return (
    <Section id="projects" title={nav("projects")} description={t("description")}>
      <ul className="border-b border-border">
        {projects.map((project) => (
          <li
            key={project.slug}
            className="group relative grid gap-4 border-t border-border py-8 sm:grid-cols-[12rem_1fr_auto] sm:items-start sm:gap-8"
          >
            <div
              aria-hidden
              className={cn(
                "relative aspect-[16/10] overflow-hidden rounded-card bg-surface-2",
                // An empty placeholder is only worth its space beside the text.
                !project.cover && "hidden sm:block",
              )}
            >
              {project.cover ? (
                <Image
                  src={project.cover}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 12rem, 100vw"
                  className="object-cover transition-transform duration-700 ease-out-expo motion-safe:group-hover:scale-[1.04]"
                />
              ) : (
                // No cover yet: a small echo of the hero grid, lit on hover.
                <>
                  <span className="absolute inset-0 bg-[radial-gradient(var(--border-strong)_1px,transparent_1.5px)] bg-size-[14px_14px] opacity-40" />
                  <span className="absolute inset-0 bg-[radial-gradient(var(--accent)_1.2px,transparent_1.7px)] bg-size-[14px_14px] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </>
              )}
            </div>

            <div className="transition-transform duration-500 ease-out-expo motion-safe:group-hover:translate-x-1">
              <h3 className="text-heading font-semibold text-balance">
                <Link
                  href={`/projects/${project.slug}`}
                  transitionTypes={["nav-forward"]}
                  className="underline-offset-4 transition-colors group-hover:text-accent group-hover:underline after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-card focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="mt-1 text-pretty text-muted">{project.summary}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li key={tech}>
                    <Badge>{tech}</Badge>
                  </li>
                ))}
              </ul>
              {(project.repo || project.demo) && (
                <div className="relative z-10 mt-2 flex w-fit flex-wrap gap-x-5">
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t("codeLabel", { title: project.title })}
                      className={linkClass}
                    >
                      <GitHubIcon />
                      {t("code")}
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t("demoLabel", { title: project.title })}
                      className={linkClass}
                    >
                      <ExternalLink aria-hidden />
                      {t("demo")}
                    </a>
                  )}
                </div>
              )}
            </div>

            <p className="text-small text-muted tabular-nums sm:text-right">
              {t(`context.${project.context}`)}
              <br className="hidden sm:block" />
              <span className="sm:hidden"> · </span>
              {formatYear(format, project.date)}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
