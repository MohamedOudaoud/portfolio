/**
 * Contact form pieces shared by the browser and the Server Action. Nothing here
 * imports zod, so the form can render without it; the schema in `./schema` is
 * loaded only when the visitor starts using the form.
 */

export type ContactField = "name" | "email" | "message";
export type ContactValues = Record<ContactField, string>;
export type FieldErrorKey =
  "nameShort" | "nameLong" | "emailInvalid" | "messageShort" | "messageLong";
export type FieldErrors = Partial<Record<ContactField, FieldErrorKey>>;

/** Limits shared by the form's HTML attributes and the zod schema. */
export const contactLimits = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  message: { min: 20, max: 5000 },
} as const;

/** Name of the honeypot input: hidden from people, filled in by naive bots. */
export const honeypotField = "website";

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      /** Form-level problem, an i18n key under `contact.form.errors`. */
      error?: "rateLimited" | "unavailable" | "failed";
      fieldErrors?: FieldErrors;
      /** Echoed back so the fields keep their content after the action. */
      values: ContactValues;
    };

export const initialContactState: ContactState = { status: "idle" };

/** Reads the form fields as strings (missing or file values become ""). */
export function readContactForm(formData: FormData): ContactValues {
  const get = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value : "";
  };
  return { name: get("name"), email: get("email"), message: get("message") };
}
