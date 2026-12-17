import { getTranslations } from "next-intl/server";
import { GridBackground } from "@/components/motion/grid-background";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getProfile } from "@/content/profile";
import type { Locale } from "@/i18n/routing";

/**
 * The page's single solid color block, over a cursor-reactive grid. The text
 * rises in with a CSS stagger (`rise` in globals.css) so it never waits for
 * JavaScript; `--rise-step` sets each line's place in the sequence.
 */
export async function Hero({ locale }: { locale: Locale }) {
  const t = await getTranslations("hero");
  const profile = getProfile(locale);

  return (
    <Container className="pt-6 sm:pt-10">
      <div className="relative isolate overflow-hidden rounded-card bg-field px-6 py-14 text-on-field sm:px-12 sm:py-20">
        <GridBackground />
        <p className="flex rise items-start gap-2 text-small text-field-muted [--rise-step:0]">
          <span aria-hidden className="relative mt-[0.45em] flex size-2 shrink-0">
            <span className="absolute inset-0 rounded-full bg-on-field motion-safe:animate-ping motion-safe:[animation-duration:2.4s]" />
            <span className="relative size-2 rounded-full bg-on-field" />
          </span>
          <span>
            {profile.status} · {profile.location}
          </span>
        </p>
        <h1 className="mt-6 rise text-display font-semibold text-balance [--rise-step:1]">
          {profile.name}
        </h1>
        <p className="mt-6 max-w-2xl rise text-lead text-pretty text-field-muted [--rise-step:2]">
          {profile.headline}
        </p>
        <div className="mt-10 flex rise flex-wrap gap-3 [--rise-step:3]">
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
