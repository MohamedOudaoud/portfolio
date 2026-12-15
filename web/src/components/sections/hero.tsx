import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getProfile } from "@/content/profile";
import type { Locale } from "@/i18n/routing";

/** The page's single solid color block. */
export async function Hero({ locale }: { locale: Locale }) {
  const t = await getTranslations("hero");
  const profile = getProfile(locale);

  return (
    <Container className="pt-6 sm:pt-10">
      <div className="rounded-card bg-field px-6 py-14 text-on-field sm:px-12 sm:py-20">
        <p className="flex items-start gap-2 text-small text-field-muted">
          <span aria-hidden className="mt-[0.45em] size-2 shrink-0 rounded-full bg-on-field" />
          <span>
            {profile.status} · {profile.location}
          </span>
        </p>
        <h1 className="mt-6 text-display font-semibold text-balance">{profile.name}</h1>
        <p className="mt-6 max-w-2xl text-lead text-pretty text-field-muted">{profile.headline}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="#projects" variant="on-field">
            {t("viewProjects")}
          </ButtonLink>
          <ButtonLink
            href="#contact"
            variant="ghost"
            className="border border-field-muted text-on-field hover:bg-on-field hover:text-field"
          >
            {t("contact")}
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}
