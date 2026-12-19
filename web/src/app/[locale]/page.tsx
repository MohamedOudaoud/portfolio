import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { PageTransition } from "@/components/motion/page-transition";
import { JsonLd } from "@/components/seo/json-ld";
import { About } from "@/components/sections/about";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { personJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getTranslations("metadata"), getLocale()]);
  return pageMetadata({
    locale,
    pathname: "/",
    title: t("title"),
    description: t("description"),
    imageAlt: t("title"),
  });
}

export default async function Home() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("metadata")]);

  return (
    <PageTransition>
      <JsonLd data={personJsonLd(locale, t("description"))} />
      <Hero locale={locale} />
      <About locale={locale} />
      <Projects locale={locale} />
      <Experience locale={locale} />
      <Skills locale={locale} />
      <Education locale={locale} />
      <Certifications locale={locale} />
      <Contact locale={locale} />
    </PageTransition>
  );
}
