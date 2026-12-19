// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LocaleSwitcher } from "./locale-switcher";

// The browser path, prefix included, as Next would report it.
let browserPath = "/";
vi.mock("next/navigation", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/navigation")>()),
  usePathname: () => browserPath,
}));

afterEach(cleanup);

function renderAt(path: string, locale: "en" | "fr") {
  browserPath = path;
  render(
    <NextIntlClientProvider locale={locale} messages={{}}>
      <LocaleSwitcher target={locale === "en" ? "Français" : "English"} title="Switch" />
    </NextIntlClientProvider>,
  );
  return screen.getByRole("link");
}

describe("LocaleSwitcher", () => {
  it.each([
    ["/", "en", "/fr", "fr"],
    ["/projects/booking", "en", "/fr/projects/booking", "fr"],
    ["/fr", "fr", "/", "en"],
    ["/fr/projects/booking", "fr", "/projects/booking", "en"],
  ] as const)("links %s (%s) to %s", (path, locale, href, other) => {
    const link = renderAt(path, locale);
    expect(link.getAttribute("href")).toBe(href);
    expect(link.getAttribute("lang")).toBe(other);
    expect(link.getAttribute("hreflang")).toBe(other);
  });

  it("uses the other language's name as its accessible name", () => {
    expect(renderAt("/", "en").textContent).toBe("Français");
  });
});
