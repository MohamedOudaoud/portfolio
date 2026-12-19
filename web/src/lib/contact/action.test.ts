import { beforeEach, describe, expect, it, vi } from "vitest";
import { sendContactMessage } from "./action";
import { takeToken } from "./rate-limit";
import { sendContactEmail } from "./send-email";

vi.mock("next/headers", () => ({
  headers: async () => new Headers({ "x-forwarded-for": "203.0.113.7, 10.0.0.1" }),
}));
vi.mock("./rate-limit", () => ({ takeToken: vi.fn(() => true) }));
vi.mock("./send-email", () => ({ sendContactEmail: vi.fn(async () => "sent") }));

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  message: "Hello, I would like to talk about an internship.",
};

function form(fields: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
}

const submit = (fields: Record<string, string>, locale = "en") =>
  sendContactMessage(locale, { status: "idle" }, form(fields));

describe("sendContactMessage", () => {
  beforeEach(() => {
    vi.mocked(takeToken).mockReset().mockReturnValue(true);
    vi.mocked(sendContactEmail).mockReset().mockResolvedValue("sent");
  });

  it("sends a valid message with the visitor's locale", async () => {
    expect(await submit(valid, "fr")).toEqual({ status: "success" });
    expect(sendContactEmail).toHaveBeenCalledWith(valid, "fr");
    // The first address of x-forwarded-for is the visitor.
    expect(takeToken).toHaveBeenCalledWith("203.0.113.7");
  });

  it("falls back to the default locale for an unknown one", async () => {
    await submit(valid, "de");
    expect(sendContactEmail).toHaveBeenCalledWith(valid, "en");
  });

  it("fakes success for a filled honeypot and sends nothing", async () => {
    expect(await submit({ ...valid, website: "https://spam.example" })).toEqual({
      status: "success",
    });
    expect(takeToken).not.toHaveBeenCalled();
    expect(sendContactEmail).not.toHaveBeenCalled();
  });

  it("ignores a honeypot that only holds whitespace", async () => {
    expect(await submit({ ...valid, website: "  " })).toEqual({ status: "success" });
    expect(sendContactEmail).toHaveBeenCalledOnce();
  });

  it("returns field errors and the values when validation fails", async () => {
    const fields = { ...valid, email: "nope" };
    expect(await submit(fields)).toEqual({
      status: "error",
      fieldErrors: { email: "emailInvalid" },
      values: fields,
    });
    expect(sendContactEmail).not.toHaveBeenCalled();
  });

  it("refuses when the visitor is rate limited", async () => {
    vi.mocked(takeToken).mockReturnValue(false);
    expect(await submit(valid)).toEqual({ status: "error", error: "rateLimited", values: valid });
    expect(sendContactEmail).not.toHaveBeenCalled();
  });

  it.each([
    ["unconfigured", "unavailable"],
    ["failed", "failed"],
  ] as const)("maps a %s send to the %s error", async (result, error) => {
    vi.mocked(sendContactEmail).mockResolvedValue(result);
    expect(await submit(valid)).toEqual({ status: "error", error, values: valid });
  });
});
