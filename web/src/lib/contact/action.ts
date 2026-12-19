"use server";

import { headers } from "next/headers";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { takeToken } from "./rate-limit";
import { type ContactState, honeypotField, readContactForm } from "./form";
import { validateContact } from "./schema";
import { sendContactEmail } from "./send-email";

/**
 * Server Action behind the contact form (used with `useActionState`). The form
 * binds `locale`: `next/root-params` (and so `getLocale()`) is not available
 * inside Server Actions.
 */
export async function sendContactMessage(
  locale: string,
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const values = readContactForm(formData);

  // A filled honeypot means a bot: pretend it worked and send nothing.
  const trap = formData.get(honeypotField);
  if (typeof trap === "string" && trap.trim() !== "") return { status: "success" };

  // Validate again: the browser check can be skipped by posting directly.
  const parsed = validateContact(values);
  if (!parsed.success) return { status: "error", fieldErrors: parsed.fieldErrors, values };

  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    requestHeaders.get("x-real-ip") ||
    "unknown";
  if (!takeToken(ip)) return { status: "error", error: "rateLimited", values };

  const result = await sendContactEmail(
    parsed.data,
    hasLocale(routing.locales, locale) ? locale : routing.defaultLocale,
  );
  if (result === "sent") return { status: "success" };
  return { status: "error", error: result === "unconfigured" ? "unavailable" : "failed", values };
}
