import { getFormatter, getTranslations } from "next-intl/server";
import { Row } from "@/components/ui/row";
import { Section } from "@/components/ui/section";
import { getEducation } from "@/content/education";
import type { Locale } from "@/i18n/routing";
import { formatPeriod } from "@/lib/dates";

export async function Education({ locale }: { locale: Locale }) {
  const [t, format] = await Promise.all([getTranslations(), getFormatter()]);
  const items = getEducation(locale);
  if (items.length === 0) return null;

  return (
    <Section id="education" title={t("education.title")}>
      <ol className="border-b border-border">
        {items.map((item) => (
          <Row
            as="li"
            key={`${item.school}-${item.start}`}
            label={formatPeriod(format, item.start, item.end, t("experience.present"))}
          >
            <h3 className="font-semibold text-balance">{item.degree}</h3>
            <p className="mt-1 text-muted">
              {item.school} · {item.location}
            </p>
            {item.details && <p className="mt-3 max-w-prose text-pretty">{item.details}</p>}
          </Row>
        ))}
      </ol>
    </Section>
  );
}
