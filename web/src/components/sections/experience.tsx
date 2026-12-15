import { getFormatter, getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { Row } from "@/components/ui/row";
import { Section } from "@/components/ui/section";
import { getExperience } from "@/content/experience";
import type { Locale } from "@/i18n/routing";
import { formatPeriod } from "@/lib/dates";

export async function Experience({ locale }: { locale: Locale }) {
  const [t, format] = await Promise.all([getTranslations(), getFormatter()]);
  const items = getExperience(locale);
  if (items.length === 0) return null;

  return (
    <Section id="experience" title={t("nav.experience")}>
      <ol className="border-b border-border">
        {items.map((item) => (
          <Row
            as="li"
            key={`${item.organization}-${item.start}`}
            label={formatPeriod(format, item.start, item.end, t("experience.present"))}
          >
            <h3 className="text-heading font-semibold text-balance">{item.role}</h3>
            <p className="mt-1 text-muted">
              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline-offset-4 hover:text-accent-strong hover:underline"
                >
                  {item.organization}
                </a>
              ) : (
                item.organization
              )}{" "}
              · {item.location}
            </p>
            <p className="mt-4 max-w-prose text-pretty">{item.summary}</p>
            {item.highlights.length > 0 && (
              <ul className="mt-3 max-w-prose list-disc space-y-1.5 pl-5 text-pretty marker:text-muted">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            )}
            <ul className="mt-4 flex flex-wrap gap-2">
              {item.stack.map((tech) => (
                <li key={tech}>
                  <Badge>{tech}</Badge>
                </li>
              ))}
            </ul>
          </Row>
        ))}
      </ol>
    </Section>
  );
}
