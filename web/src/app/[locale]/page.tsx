import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Link } from "@/i18n/navigation";
import { sectionIds } from "@/lib/site";

// TEMPORARY home page. The design system is reviewed at /design;
// the real home sections replace this file in Phase 5.

export default async function Home() {
  const t = await getTranslations();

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
      {sectionIds.map((id) => (
        <Section key={id} id={id} title={t(`nav.${id}`)} className="py-10 sm:py-12" />
      ))}
    </>
  );
}
