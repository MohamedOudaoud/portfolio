import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { OgStack, ogStyles, plainText, renderOgCard } from "@/lib/og";
import { getProject, getProjectSlugs } from "@/lib/projects";
import { ogImageSize } from "@/lib/seo";
import { site } from "@/lib/site";

// Linked from `pageMetadata()` with a localized alt text.
export const size = ogImageSize;
export const contentType = "image/png";

/** Metadata routes don't inherit the layout's params: render every locale × project at build. */
export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  return routing.locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

/** Social card of a case study: title, summary and the first few technologies. */
export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const project = await getProject(locale, slug);
  if (!project) notFound();
  const t = await getTranslations({ locale, namespace: "projects" });

  return renderOgCard({
    eyebrow: `${site.name} · ${t(`context.${project.context}`)}`,
    children: (
      <OgStack>
        <div
          style={{
            ...ogStyles.title,
            display: "flex",
            // Long titles step down so title, summary and stack still fit.
            fontSize: project.title.length > 32 ? 68 : 88,
            maxWidth: 1050,
          }}
        >
          {plainText(project.title)}
        </div>
        <div
          style={{
            ...ogStyles.lead,
            display: "block",
            fontSize: 32,
            marginTop: 24,
            maxWidth: 980,
            lineClamp: 2,
          }}
        >
          {plainText(project.summary)}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 36 }}>
          {project.stack.slice(0, 5).map((tech) => (
            <div key={tech} style={ogStyles.chip}>
              {tech}
            </div>
          ))}
        </div>
      </OgStack>
    ),
  });
}
