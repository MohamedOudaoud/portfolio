import { describe, expect, it } from "vitest";
import { localizedAlternates, localizedPath, localizedUrl } from "./seo";
import { siteUrl } from "./site";

describe("localized URLs", () => {
  it.each([
    ["/", "en", "/"],
    ["/", "fr", "/fr"],
    ["/projects/booking", "en", "/projects/booking"],
    ["/projects/booking", "fr", "/fr/projects/booking"],
  ] as const)("maps %s in %s to %s", (pathname, locale, expected) => {
    expect(localizedPath(pathname, locale)).toBe(expected);
  });

  it("uses the bare origin for the English home", () => {
    expect(localizedUrl("/", "en")).toBe(siteUrl);
    expect(localizedUrl("/", "fr")).toBe(`${siteUrl}/fr`);
  });

  it("gives a canonical URL and hreflang alternates with English as x-default", () => {
    expect(localizedAlternates("/projects/booking", "fr")).toEqual({
      canonical: `${siteUrl}/fr/projects/booking`,
      languages: {
        en: `${siteUrl}/projects/booking`,
        fr: `${siteUrl}/fr/projects/booking`,
        "x-default": `${siteUrl}/projects/booking`,
      },
    });
  });
});
