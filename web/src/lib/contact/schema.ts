// zod/mini: same validation as classic zod, but tree-shakable. The contact form
// loads this module on demand, so zod is not part of the page's first JavaScript.
import * as z from "zod/mini";
import {
  type ContactField,
  type ContactValues,
  contactLimits,
  type FieldErrorKey,
  type FieldErrors,
} from "./form";

/**
 * Error messages are i18n keys under `contact.form.errors`, so the same schema
 * validates in the browser and in the Server Action and the UI translates.
 */
export const contactSchema = z.object({
  name: z
    .string()
    .check(
      z.trim(),
      z.minLength(contactLimits.name.min, "nameShort"),
      z.maxLength(contactLimits.name.max, "nameLong"),
    ),
  email: z.pipe(
    z.string().check(z.trim(), z.maxLength(contactLimits.email.max, "emailInvalid")),
    z.email("emailInvalid"),
  ),
  message: z
    .string()
    .check(
      z.trim(),
      z.minLength(contactLimits.message.min, "messageShort"),
      z.maxLength(contactLimits.message.max, "messageLong"),
    ),
} satisfies Record<ContactField, z.ZodMiniType>);

export type ContactInput = z.infer<typeof contactSchema>;

/** Validates raw values and returns either the clean input or one error key per field. */
export function validateContact(
  values: ContactValues,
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
