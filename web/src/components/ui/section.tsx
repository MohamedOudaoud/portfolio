import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./container";

type SectionProps = Omit<ComponentProps<"section">, "title"> & {
  id: string;
  title: ReactNode;
  description?: ReactNode;
};

/** A page section with an anchor id and a heading block. */
export function Section({ id, title, description, className, children, ...props }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("py-16 sm:py-24", className)}
      {...props}
    >
      <Container>
        <header className="mb-10 max-w-2xl sm:mb-12">
          <h2 id={headingId} className="text-title font-semibold text-balance">
            {title}
          </h2>
          {description && <p className="mt-3 text-lead text-pretty text-muted">{description}</p>}
        </header>
        {children}
      </Container>
    </section>
  );
}
