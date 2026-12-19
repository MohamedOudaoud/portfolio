import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getPathname } from "@/i18n/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("notFound");
  return { title: t("metaTitle"), robots: { index: false } };
}

/** Rendered for `notFound()` and, through `[...rest]`, for any unknown URL. */
export default async function NotFound() {
  const [t, locale] = await Promise.all([getTranslations("notFound"), getLocale()]);

  return (
    <Container className="py-24 sm:py-32">
      <p className="text-small text-muted tabular-nums">404</p>
      <h1 className="mt-3 max-w-2xl text-title font-semibold text-balance">{t("title")}</h1>
      <p className="mt-4 max-w-2xl text-lead text-pretty text-muted">{t("description")}</p>
      <ButtonLink href={getPathname({ href: "/", locale })} className="mt-10">
        {t("home")}
      </ButtonLink>
    </Container>
  );
}
