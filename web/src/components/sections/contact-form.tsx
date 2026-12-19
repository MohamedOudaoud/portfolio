"use client";

import { CircleAlert, CircleCheck } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { type FormEvent, useActionState, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/field";
import { sendContactMessage } from "@/lib/contact/action";
import {
  type ContactField,
  contactLimits,
  type FieldErrors,
  honeypotField,
  initialContactState,
  readContactForm,
} from "@/lib/contact/form";

const fieldOrder: ContactField[] = ["name", "email", "message"];

type Validate = typeof import("@/lib/contact/schema").validateContact;

/**
 * The zod validator, fetched the first time the visitor focuses or points at
 * the form so it stays out of the page's first JavaScript. `null` means it
 * failed to load: the form then submits as is and the server validates.
 */
let validator: Validate | null | undefined;
let validatorRequest: Promise<void> | undefined;

function loadValidator() {
  validatorRequest ??= import("@/lib/contact/schema").then(
    (mod) => {
      validator = mod.validateContact;
    },
    () => {
      validator = null;
    },
  );
  return validatorRequest;
}

/** The contact form. Remounting it (new `key`) starts a fresh message after a success. */
export function ContactForm({ email }: { email: string }) {
  const [round, setRound] = useState(0);
  return <ContactFormInner key={round} email={email} onReset={() => setRound((r) => r + 1)} />;
}

function ContactFormInner({ email, onReset }: { email: string; onReset: () => void }) {
  const t = useTranslations("contact.form");
  const locale = useLocale();
  const [state, formAction, pending] = useActionState(
    sendContactMessage.bind(null, locale),
    initialContactState,
  );
  // Errors found in the browser before submitting; the server's take over after a round trip.
  const [clientErrors, setClientErrors] = useState<FieldErrors | null>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  const serverErrors = state.status === "error" ? state.fieldErrors : undefined;
  const fieldErrors = clientErrors ?? serverErrors ?? {};
  const values = state.status === "error" ? state.values : undefined;

  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
  }, [state.status]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    if (validator === undefined) {
      // Submitted before the validator arrived: wait for it, then submit again.
      event.preventDefault();
      void loadValidator().then(() => form.requestSubmit());
      return;
    }
    if (validator === null) return; // Let the server validate.

    const result = validator(readContactForm(new FormData(form)));
    if (result.success) {
      setClientErrors(null);
      return; // Let React run the Server Action.
    }
    event.preventDefault();
    setClientErrors(result.fieldErrors);
    const first = fieldOrder.find((field) => result.fieldErrors[field]);
    if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
  }

  // Clear a field's error as soon as the visitor edits it.
  function clearError(field: ContactField) {
    if (!fieldErrors[field]) return;
    setClientErrors({ ...fieldErrors, [field]: undefined });
  }

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-card border border-border p-6 sm:p-8">
        <CircleCheck aria-hidden className="size-6 text-accent" />
        <h3
          ref={successRef}
          tabIndex={-1}
          className="mt-4 text-heading font-semibold focus:outline-none"
        >
          {t("successTitle")}
        </h3>
        <p className="mt-2 text-pretty text-muted">{t("successBody")}</p>
        <Button variant="secondary" className="mt-6" onClick={onReset}>
          {t("sendAnother")}
        </Button>
      </div>
    );
  }

  const formError = state.status === "error" ? state.error : undefined;
  const errorText = (field: ContactField) => {
    const key = fieldErrors[field];
    return key ? t(`errors.${key}`) : undefined;
  };

  return (
    <form
      action={formAction}
      onSubmit={handleSubmit}
      onFocus={loadValidator}
      onPointerEnter={loadValidator}
      noValidate
      className="grid gap-6"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField
          label={t("name")}
          name="name"
          autoComplete="name"
          required
          maxLength={contactLimits.name.max}
          defaultValue={values?.name}
          error={errorText("name")}
          onChange={() => clearError("name")}
        />
        <TextField
          label={t("email")}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          maxLength={contactLimits.email.max}
          placeholder={t("emailPlaceholder")}
          defaultValue={values?.email}
          error={errorText("email")}
          onChange={() => clearError("email")}
        />
      </div>
      <TextField
        label={t("message")}
        name="message"
        multiline
        rows={6}
        required
        maxLength={contactLimits.message.max}
        hint={t("messageHint", { min: contactLimits.message.min })}
        defaultValue={values?.message}
        error={errorText("message")}
        onChange={() => clearError("message")}
      />

      {/* Honeypot: off-screen and skipped by keyboard and screen readers. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name={honeypotField} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {formError && (
        <p
          role="alert"
          className="flex gap-2.5 rounded-control border border-danger p-3 text-small text-danger"
        >
          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
          <span>{t(`errors.${formError}`, { email })}</span>
        </p>
      )}

      <div>
        <Button type="submit" disabled={pending} aria-disabled={pending}>
          {pending ? t("sending") : t("submit")}
        </Button>
      </div>
    </form>
  );
}
