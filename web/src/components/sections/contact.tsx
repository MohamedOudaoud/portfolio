import { getTranslations } from "next-intl/server";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/brand-icons";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { site } from "@/lib/site";
import { ContactForm } from "./contact-form";

/** Contact form, with direct email and profile links beside it. */
export async function Contact() {
  const t = await getTranslations();

  return (
    <Section id="contact" title={t("nav.contact")} description={t("contact.description")}>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:order-2">
          <ContactForm email={site.links.email} />
        </div>
        <div className="border-t border-border pt-8 lg:order-1 lg:border-t-0 lg:pt-0">
          <p className="text-small text-muted">{t("contact.direct")}</p>
          <a
            href={`mailto:${site.links.email}`}
            className="mt-2 inline-block text-heading font-semibold break-all text-accent underline-offset-4 hover:text-accent-strong hover:underline"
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
        </div>
      </div>
    </Section>
  );
}
