import { getTranslations } from "next-intl/server";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/brand-icons";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { site } from "@/lib/site";

/** Direct contact links. The form arrives in Phase 8. */
export async function Contact() {
  const t = await getTranslations();

  return (
    <Section id="contact" title={t("nav.contact")} description={t("contact.description")}>
      <a
        href={`mailto:${site.links.email}`}
        className="text-heading font-semibold break-all text-accent underline-offset-4 hover:text-accent-strong hover:underline sm:text-title"
      >
        {site.links.email}
      </a>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href={site.links.linkedin} variant="secondary">
          <LinkedInIcon />
          LinkedIn
        </ButtonLink>
        <ButtonLink href={site.links.github} variant="secondary">
          <GitHubIcon />
          GitHub
        </ButtonLink>
      </div>
    </Section>
  );
}
