import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type BadgeProps = ComponentProps<"span"> & { variant?: "default" | "accent" };

/** Compact label for tech stack items and statuses. Sentence case, never uppercase. */
export function Badge({ variant = "default", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-control px-2 py-0.5 text-small whitespace-nowrap",
        variant === "default" && "bg-surface-2 text-muted",
        variant === "accent" && "bg-accent-soft text-accent",
        className,
      )}
      {...props}
    />
  );
}
