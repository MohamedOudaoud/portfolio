import { ArrowUpRight, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

// TEMPORARY styleguide to review the design system (Phase 2).
// Replaced by the real home page sections in Phase 5.

const swatches = [
  ["background", "bg-background"],
  ["surface", "bg-surface"],
  ["surface-2", "bg-surface-2"],
  ["border", "bg-border"],
  ["muted", "bg-muted"],
  ["foreground", "bg-foreground"],
  ["accent", "bg-accent"],
  ["accent-soft", "bg-accent-soft"],
] as const;

export default function Home() {
  return (
    <>
      <div className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-40 h-96 bg-[radial-gradient(ellipse_at_center,var(--glow),transparent_70%)]"
        />
        <Container className="relative py-24 sm:py-32">
          <p className="mb-4 font-mono text-sm text-accent">Design system · Phase 2</p>
          <h1 className="max-w-4xl text-display font-semibold text-balance">
            Mohamed Oudaoud builds full-stack products.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-pretty text-muted sm:text-xl">
            Full-stack Engineer · Spring Boot &amp; React · AI-curious. 4th-year Software
            Engineering student at ENSA Agadir.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="#projects">
              View projects <ArrowUpRight aria-hidden />
            </ButtonLink>
            <Button variant="secondary">
              <Download aria-hidden /> Download CV
            </Button>
            <Button variant="ghost">Ghost button</Button>
          </div>
        </Container>
      </div>

      <Section id="about" eyebrow="01 · Colors" title="Semantic tokens">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {swatches.map(([name, cls]) => (
            <div key={name}>
              <div className={`h-16 rounded-xl border border-border ${cls}`} />
              <p className="mt-2 font-mono text-xs text-muted">{name}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="projects"
        eyebrow="02 · Components"
        title="Cards & badges"
        description="Interactive cards lift slightly on hover; badges carry the tech stack."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {["Spring Boot API", "React dashboard", "RAG assistant"].map((title) => (
            <Card key={title} interactive>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted">
                Placeholder description to check typography and spacing inside a card.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge>Java</Badge>
                <Badge>Spring Boot</Badge>
                <Badge variant="accent">AI</Badge>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="experience" eyebrow="03 · Type" title="Typography scale">
        <div className="space-y-4">
          <p className="text-display font-semibold">Display</p>
          <p className="text-title font-semibold">Title</p>
          <p className="text-xl">Lead text: readable for HR in ten seconds.</p>
          <p className="max-w-prose text-muted">
            Body text in muted color. Accents français : é è à ç ô — l&apos;ingénierie logicielle.
          </p>
          <p className="font-mono text-sm">
            const stack = [&quot;Spring Boot&quot;, &quot;React&quot;];
          </p>
        </div>
      </Section>

      <Section id="skills" eyebrow="04" title="Skills anchor" className="py-10 sm:py-12" />
      <Section id="contact" eyebrow="05" title="Contact anchor" className="py-10 sm:py-12" />
    </>
  );
}
