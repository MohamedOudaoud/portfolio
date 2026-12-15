import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type BadgeProps = ComponentProps<"span"> & { variant?: "default" | "accent" };

/** Compact label for tech stack items and statuses. */
export function Badge({ variant = "default", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-xs whitespace-nowrap",
        variant === "default" && "border-border bg-surface-2 text-muted",
        variant === "accent" && "border-transparent bg-accent-soft text-accent",
        className,
      )}
      {...props}
    />
  );
}
