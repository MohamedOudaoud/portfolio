import { createFormatter } from "next-intl";
import { describe, expect, it } from "vitest";
import { formatMonth, formatPeriod, formatYear, parseIsoDate } from "./dates";

const en = createFormatter({ locale: "en" });
const fr = createFormatter({ locale: "fr" });

describe("dates", () => {
  it("parses month and day precision as UTC midnight", () => {
    expect(parseIsoDate("2026-07").toISOString()).toBe("2026-07-01T00:00:00.000Z");
    expect(parseIsoDate("2026-07-14").toISOString()).toBe("2026-07-14T00:00:00.000Z");
  });

  it("formats months and years per locale", () => {
    expect(formatMonth(en, "2026-07")).toBe("Jul 2026");
    expect(formatMonth(fr, "2026-07")).toBe("juil. 2026");
    expect(formatYear(fr, "2026-07-14")).toBe("2026");
  });

  it("formats a period, open-ended when there is no end", () => {
    expect(formatPeriod(en, "2026-07", "2026-08", "Present")).toBe("Jul 2026 – Aug 2026");
    expect(formatPeriod(fr, "2026-07", undefined, "Aujourd’hui")).toBe("juil. 2026 – Aujourd’hui");
  });
});
