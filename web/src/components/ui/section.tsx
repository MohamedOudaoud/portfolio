import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./container";

type SectionProps = Omit<ComponentProps<"section">, "title"> & {
  id: string;
  /** Small monospace label above the title, e.g. "01 · About". */
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
};

/** A home-page section with an anchor id and an editorial heading block. */
export function Section({
  id,
  eyebrow,
  title,
  description,
  className,
  children,
  ...props
}: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("py-20 sm:py-28", className)}
      {...props}
    >
      <Container>
        <header className="mb-10 max-w-2xl sm:mb-14">
          {eyebrow && (
            <p className="mb-3 font-mono text-xs tracking-widest text-accent uppercase">
              {eyebrow}
            </p>
          )}
          <h2 id={headingId} className="text-title font-semibold text-balance">
            {title}
          </h2>
          {description && <p className="mt-4 text-lg text-pretty text-muted">{description}</p>}
        </header>
        {children}
      </Container>
    </section>
  );
}
