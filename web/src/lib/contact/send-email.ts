import "server-only";
import type { ContactInput } from "./schema";

type SendResult = "sent" | "unconfigured" | "failed";

/**
 * Sends the message to the site owner through Resend's REST API (a single
 * POST, so no SDK dependency). The visitor's address goes in `reply_to`, so
 * answering the email replies to them directly.
 */
export async function sendContactEmail(input: ContactInput, locale: string): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  // Resend's shared sender works without a verified domain, but can only
  // deliver to the address that owns the Resend account.
  const from = process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";

  if (!apiKey || !to) {
    console.warn(
      "[contact] RESEND_API_KEY or CONTACT_TO_EMAIL is not set; the message was not sent.",
    );
    return "unconfigured";
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: input.email,
        subject: `Portfolio: message from ${input.name}`,
        text: [
          `From: ${input.name} <${input.email}>`,
          `Site language: ${locale.toUpperCase()}`,
          "",
          input.message,
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error(`[contact] Resend answered ${response.status}: ${await response.text()}`);
      return "failed";
    }
    return "sent";
  } catch (error) {
    console.error("[contact] Could not reach Resend:", error);
    return "failed";
  }
}
