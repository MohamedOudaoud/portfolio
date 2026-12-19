import { getEducation } from "@/content/education";
import { getProfile } from "@/content/profile";
import { getSkillGroups } from "@/content/skills";
import type { Locale } from "@/i18n/routing";
import { localizedUrl } from "./seo";
import { site, siteUrl } from "./site";

/** Placeholders (`TODO` in the content files) must not reach search engines. */
const isFilled = (value: string) => !value.includes("TODO");

/**
 * schema.org `ProfilePage` whose main entity is the site owner, built from the
 * same content as the page so the two never disagree.
 * https://developers.google.com/search/docs/appearance/structured-data/profile-page
 */
export function personJsonLd(locale: Locale, description: string) {
  const profile = getProfile(locale);
  const url = localizedUrl("/", locale);
  const schools = [...new Set(getEducation(locale).map((item) => item.school))];
  const sameAs = [site.links.github, site.links.linkedin].filter(isFilled);

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${url}#profile`,
    url,
    name: profile.name,
    description,
    inLanguage: locale,
    mainEntity: {
      "@type": "Person",
      "@id": `${siteUrl}#person`,
      name: profile.name,
      url,
      // The headline uses non-breaking hyphens for display; plain text here.
      description: profile.headline.replace(/\u2011/g, "-"),
      homeLocation: { "@type": "Place", name: profile.location },
      affiliation: schools.map((name) => ({ "@type": "EducationalOrganization", name })),
      knowsAbout: getSkillGroups(locale)
        .flatMap((group) => group.items)
        .filter(isFilled),
      ...(sameAs.length > 0 && { sameAs }),
    },
  };
}
