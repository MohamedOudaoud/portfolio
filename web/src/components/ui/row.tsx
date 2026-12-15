import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type RowProps = {
  label: ReactNode;
  children: ReactNode;
  /** Render as a list item inside a `<ul>`/`<ol>`. */
  as?: "div" | "li";
  className?: string;
};

/**
 * A label column and a content column, separated from the previous row by a
 * divider. Lists of rows read like a CV; close the list with `border-b`.
 */
export function Row({ label, children, as: Tag = "div", className }: RowProps) {
  return (
    <Tag
      className={cn(
        "grid gap-3 border-t border-border py-6 sm:grid-cols-[10rem_1fr] sm:gap-8",
        className,
      )}
    >
      <div className="text-small text-muted tabular-nums">{label}</div>
      <div className="min-w-0">{children}</div>
    </Tag>
  );
}
