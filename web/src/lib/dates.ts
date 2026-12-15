import type { getFormatter } from "next-intl/server";

type Formatter = Awaited<ReturnType<typeof getFormatter>>;

/**
 * Parses a content date (`"YYYY-MM"` or `"YYYY-MM-DD"`) as UTC midnight.
 * It never reads the clock, so it is safe during prerender.
 */
export function parseIsoDate(value: string): Date {
  const [year = 1970, month = 1, day = 1] = value.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

/** "Jul 2026" / "juil. 2026". */
export function formatMonth(format: Formatter, value: string) {
  return format.dateTime(parseIsoDate(value), {
    year: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

export function formatYear(format: Formatter, value: string) {
  return format.dateTime(parseIsoDate(value), { year: "numeric", timeZone: "UTC" });
}

/** "Jul 2026 – Aug 2026", or "Jul 2026 – Present" when `end` is missing. */
export function formatPeriod(
  format: Formatter,
  start: string,
  end: string | undefined,
  present: string,
) {
  return `${formatMonth(format, start)} – ${end ? formatMonth(format, end) : present}`;
}
