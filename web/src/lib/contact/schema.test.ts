import { describe, expect, it } from "vitest";
import { contactLimits } from "./form";
import { validateContact } from "./schema";

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  message: "Hello, I would like to talk about an internship.",
};

describe("validateContact", () => {
  it("accepts a valid message and trims every field", () => {
    const result = validateContact({
      name: "  Ada Lovelace ",
      email: " ada@example.com\n",
      message: `\n${valid.message}  `,
    });
    expect(result).toEqual({ success: true, data: valid });
  });

  it.each([
    ["name", "A", "nameShort"],
    ["name", "   A   ", "nameShort"],
    ["name", "x".repeat(contactLimits.name.max + 1), "nameLong"],
    ["email", "not-an-email", "emailInvalid"],
    ["email", "", "emailInvalid"],
    ["email", `${"a".repeat(250)}@example.com`, "emailInvalid"],
    ["message", "Too short", "messageShort"],
    ["message", "x".repeat(contactLimits.message.max + 1), "messageLong"],
  ] as const)("reports %s %j as %s", (field, value, key) => {
    expect(validateContact({ ...valid, [field]: value })).toEqual({
      success: false,
      fieldErrors: { [field]: key },
    });
  });

  it("reports one error key per invalid field", () => {
    expect(validateContact({ name: "", email: "nope", message: "" })).toEqual({
      success: false,
      fieldErrors: { name: "nameShort", email: "emailInvalid", message: "messageShort" },
    });
  });
});
