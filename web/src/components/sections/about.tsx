import { getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/section";
import { getProfile } from "@/content/profile";
import type { Locale } from "@/i18n/routing";

export async function About({ locale }: { locale: Locale }) {
  const t = await getTranslations();
  const profile = getProfile(locale);
  const facts = [...profile.facts, { label: t("about.location"), value: profile.location }];

  return (
    <Section id="about" title={t("nav.about")}>
      <div className="grid gap-12 md:grid-cols-[1fr_16rem] md:gap-16">
        <div className="max-w-prose space-y-5 text-lead text-pretty">
          {profile.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <aside aria-label={t("about.facts")} className="grid content-start gap-8">
          {/* TODO: replace with a next/image portrait (Phase 14). */}
          <div aria-hidden className="aspect-[4/5] w-40 rounded-card bg-surface-2 md:w-full" />
          <dl className="border-b border-border">
            {facts.map((fact) => (
              <div key={fact.label} className="border-t border-border py-3">
                <dt className="text-small text-muted">{fact.label}</dt>
                <dd className="mt-0.5">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </Section>
  );
}
