import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "on-field";
type Size = "md" | "sm" | "icon";

const base =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-control font-medium whitespace-nowrap transition-colors duration-150 ease-out disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent text-accent-foreground hover:bg-accent-strong",
  secondary: "border border-border-strong text-foreground hover:border-foreground",
  ghost: "text-muted hover:bg-surface-2 hover:text-foreground",
  // For use on the solid `field` color block.
  "on-field": "bg-on-field text-field hover:bg-field-muted",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-body",
  sm: "h-9 px-3.5 text-small",
  // 44×44 px: minimum comfortable touch target.
  icon: "size-11",
};

export function buttonVariants({
  variant = "primary",
  size = "md",
  className,
}: { variant?: ButtonVariant; size?: Size; className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant; size?: Size };

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonVariants({ variant, size, className })} {...props} />;
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: ButtonVariant; size?: Size };

/** A link styled as a button. External URLs open in a new tab. */
export function ButtonLink({ variant, size, className, href, ...props }: ButtonLinkProps) {
  const isExternal = typeof href === "string" && /^https?:\/\//.test(href);
  return (
    <Link
      href={href}
      className={buttonVariants({ variant, size, className })}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    />
  );
}
