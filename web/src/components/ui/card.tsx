import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type CardProps = ComponentProps<"div"> & {
  /** Adds hover feedback; use when the whole card is clickable. */
  interactive?: boolean;
};

/**
 * A bordered panel for content that must stand apart (a form, a callout).
 * Lists of similar items (projects, experience) use plain rows instead of cards.
 */
export function Card({ interactive = false, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card border border-border bg-surface p-6",
        interactive && "transition-colors duration-150 hover:border-border-strong",
        className,
      )}
      {...props}
    />
  );
}
