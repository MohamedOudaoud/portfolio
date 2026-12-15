import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { Row } from "@/components/ui/row";
import { Section } from "@/components/ui/section";
import { getSkillGroups } from "@/content/skills";
import type { Locale } from "@/i18n/routing";

export async function Skills({ locale }: { locale: Locale }) {
  const t = await getTranslations();
  const groups = getSkillGroups(locale);

  return (
    <Section id="skills" title={t("nav.skills")} description={t("skills.description")}>
      <ul className="border-b border-border">
        {groups.map((group) => (
          <Row as="li" key={group.id} label={<h3>{group.label}</h3>} className="sm:items-center">
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item}>
                  <Badge>{item}</Badge>
                </li>
              ))}
            </ul>
          </Row>
        ))}
      </ul>
    </Section>
  );
}
