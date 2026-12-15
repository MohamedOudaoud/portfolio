import type { ComponentProps, ReactNode } from "react";
import { useId } from "react";
import { cn } from "@/lib/utils";

const control =
  "w-full rounded-control border border-border-strong bg-surface px-3 text-body text-foreground placeholder:text-muted transition-colors duration-150 hover:border-foreground focus-visible:border-accent focus-visible:outline-offset-0 aria-invalid:border-danger";

type FieldProps = {
  label: string;
  hint?: ReactNode;
  error?: ReactNode;
  className?: string;
};

/**
 * A labelled text input. The label is always visible; hint and error text sit
 * under the field and are linked to it with `aria-describedby`.
 */
export function TextField({
  label,
  hint,
  error,
  className,
  multiline = false,
  ...props
}: FieldProps & { multiline?: boolean } & Omit<ComponentProps<"input">, "className"> &
  Omit<ComponentProps<"textarea">, "className">) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  // The error replaces the hint, so only the visible one describes the field.
  const describedBy = error ? errorId : hint ? hintId : undefined;
  const shared = {
    id,
    "aria-describedby": describedBy,
    "aria-invalid": error ? true : undefined,
  };

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-small font-medium">
        {label}
      </label>
      {multiline ? (
        <textarea
          {...(props as ComponentProps<"textarea">)}
          {...shared}
          className={cn(control, "min-h-32 py-2.5")}
        />
      ) : (
        <input
          {...(props as ComponentProps<"input">)}
          {...shared}
          className={cn(control, "h-11")}
        />
      )}
      {hint && !error && (
        <p id={hintId} className="text-small text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-small text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
