import { z } from "zod";

/** Limits shared by the form's HTML attributes and the zod schema. */
export const contactLimits = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  message: { min: 20, max: 5000 },
} as const;

/**
 * Error messages are i18n keys under `contact.form.errors`, so the same schema
 * validates in the browser and in the Server Action and the UI translates.
 */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(contactLimits.name.min, "nameShort")
    .max(contactLimits.name.max, "nameLong"),
  email: z
    .string()
    .trim()
    .max(contactLimits.email.max, "emailInvalid")
    .pipe(z.email("emailInvalid")),
  message: z
    .string()
    .trim()
    .min(contactLimits.message.min, "messageShort")
    .max(contactLimits.message.max, "messageLong"),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;
export type FieldErrorKey =
  "nameShort" | "nameLong" | "emailInvalid" | "messageShort" | "messageLong";
export type FieldErrors = Partial<Record<ContactField, FieldErrorKey>>;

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
      values: Record<ContactField, string>;
    };

export const initialContactState: ContactState = { status: "idle" };

/** Reads the form fields as strings (missing or file values become ""). */
export function readContactForm(formData: FormData): Record<ContactField, string> {
  const get = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value : "";
  };
  return { name: get("name"), email: get("email"), message: get("message") };
}

/** Validates raw values and returns either the clean input or one error key per field. */
export function validateContact(
  values: Record<ContactField, string>,
): { success: true; data: ContactInput } | { success: false; fieldErrors: FieldErrors } {
  const result = contactSchema.safeParse(values);
  if (result.success) return { success: true, data: result.data };

  const fieldErrors: FieldErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as ContactField;
    // Keep the first issue per field; zod reports them in schema order.
    fieldErrors[field] ??= issue.message as FieldErrorKey;
  }
  return { success: false, fieldErrors };
}
