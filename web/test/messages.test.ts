import { describe, expect, it } from "vitest";
import en from "../messages/en.json";
import fr from "../messages/fr.json";

type Messages = { [key: string]: string | Messages };

/** `{ a: { b: "x" } }` → `{ "a.b": "x" }`. */
function flatten(messages: Messages, prefix = ""): Record<string, string> {
  const flat: Record<string, string> = {};
  for (const [key, value] of Object.entries(messages)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") flat[path] = value;
    else Object.assign(flat, flatten(value, path));
  }
  return flat;
}

/** ICU argument names used in a message: `"Hi {name}"` → `["name"]`. */
function placeholders(message: string) {
  return [...message.matchAll(/\{\s*(\w+)/g)].map((match) => match[1]).sort();
}

const flatEn = flatten(en);
const flatFr = flatten(fr);

describe("messages", () => {
  it("has the same keys in English and French", () => {
    expect(Object.keys(flatFr).sort()).toEqual(Object.keys(flatEn).sort());
  });

  it.each(Object.keys(flatEn))("uses the same placeholders in both locales: %s", (key) => {
    expect(placeholders(flatFr[key] ?? "")).toEqual(placeholders(flatEn[key] ?? ""));
  });

  it("has no empty strings", () => {
    const empty = Object.entries({ ...prefixed("en", flatEn), ...prefixed("fr", flatFr) })
      .filter(([, value]) => value.trim() === "")
      .map(([key]) => key);
    expect(empty).toEqual([]);
  });
});

function prefixed(locale: string, flat: Record<string, string>) {
  return Object.fromEntries(
    Object.entries(flat).map(([key, value]) => [`${locale}:${key}`, value]),
  );
}
