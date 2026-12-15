import { getFormatter, getTranslations } from "next-intl/server";
import { Row } from "@/components/ui/row";
import { Section } from "@/components/ui/section";
import { getCertifications } from "@/content/certifications";
import type { Locale } from "@/i18n/routing";
import { formatMonth } from "@/lib/dates";

/** Rendered only when there is at least one certification. */
export async function Certifications({ locale }: { locale: Locale }) {
  const items = getCertifications(locale);
  if (items.length === 0) return null;
  const [t, format] = await Promise.all([getTranslations("certifications"), getFormatter()]);

  return (
    <Section id="certifications" title={t("title")}>
      <ul className="border-b border-border">
        {items.map((item) => (
          <Row as="li" key={`${item.name}-${item.date}`} label={formatMonth(format, item.date)}>
            <h3 className="font-semibold text-balance">
              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline-offset-4 hover:text-accent-strong hover:underline"
                >
                  {item.name}
                </a>
              ) : (
                item.name
              )}
            </h3>
            <p className="mt-1 text-muted">{item.issuer}</p>
          </Row>
        ))}
      </ul>
    </Section>
  );
}
