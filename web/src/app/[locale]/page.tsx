import { getLocale } from "next-intl/server";
import { PageTransition } from "@/components/motion/page-transition";
import { About } from "@/components/sections/about";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";

export default async function Home() {
  const locale = await getLocale();

  return (
    <PageTransition>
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
