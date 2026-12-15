import { Download } from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink, buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { TextField } from "@/components/ui/field";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";

// Style tile: the whole design system on one page, for review.
// Not linked from the navigation and kept out of search results.

export const metadata: Metadata = {
  title: "Style tile, portfolio design system",
  robots: { index: false, follow: false },
};

const colors = [
  { token: "background", role: "Page", light: "#FFFFFF", dark: "#111024" },
  { token: "surface-2", role: "Quiet fill: tags, thumbnails", light: "#F4F4F7", dark: "#1F1D3A" },
  { token: "border", role: "Dividers", light: "#E4E3EC", dark: "#2A2846" },
  { token: "border-strong", role: "Input outlines", light: "#8F8CA6", dark: "#6B6890" },
  { token: "muted", role: "Secondary text", light: "#5C5A72", dark: "#A4A1C0" },
  { token: "foreground", role: "Text", light: "#16152B", dark: "#ECEAF7" },
  { token: "accent", role: "Links, primary button", light: "#3C2FC0", dark: "#ACA3FF" },
  { token: "field", role: "The one color block", light: "#4A3CCF", dark: "#4A3CCF" },
] as const;

const typeScale = [
  {
    name: "Display",
    spec: "48–104 px, semibold, −3.5%",
    className: "text-display font-semibold",
    sample: "Mohamed Oudaoud",
  },
  {
    name: "Title",
    spec: "32–42 px, semibold, −2%",
    className: "text-title font-semibold",
    sample: "Projets sélectionnés",
  },
  {
    name: "Heading",
    spec: "26 px, semibold",
    className: "text-heading font-semibold",
    sample: "Booking API for a sports club",
  },
  {
    name: "Lead",
    spec: "21 px, regular",
    className: "text-lead",
    sample:
      "Étudiant en génie logiciel à l’ENSA Agadir, à la recherche d’un stage PFA pour l’été 2027.",
  },
  {
    name: "Body",
    spec: "17 px, regular, 1.65 line height",
    className: "text-body max-w-prose",
    sample:
      "I build web applications end to end: a Spring Boot API with a clear domain model, a React interface that stays fast, and the tests and pipeline that keep both honest.",
  },
  {
    name: "Small",
    spec: "14 px, regular",
    className: "text-small text-muted",
    sample: "Updated December 2026",
  },
  {
    name: "Code",
    spec: "System monospace, code only",
    className: "font-mono text-small",
    sample: "./mvnw spring-boot:run",
  },
] as const;

const sampleProjects = [
  {
    title: "Sample project one",
    summary: "A REST API with authentication, pagination and integration tests.",
    stack: ["Java", "Spring Boot", "PostgreSQL"],
    year: "2026",
  },
  {
    title: "Sample project two",
    summary: "A React dashboard that turns raw API data into a few readable charts.",
    stack: ["TypeScript", "React", "Tailwind CSS"],
    year: "2026",
  },
  {
    title: "Sample project three",
    summary: "A small assistant that answers questions about a set of documents.",
    stack: ["Python", "LLM", "pgvector"],
    year: "2025",
  },
] as const;

const principles = [
  "One color block per page. Majorelle blue fills the hero and nothing else; everywhere else it only marks what you can click.",
  "One typeface. Schibsted Grotesk carries every role through size and weight; monospace appears only for real code.",
  "Lists are rows, not cards. Projects and experience read top to bottom like a CV, separated by a single divider.",
  "Labels are plain sentence case. No uppercase eyebrows, no section numbers, no decorative arrows.",
  "Motion answers actions only: hover, focus and open states. Nothing animates on its own.",
];

function SwatchRow({ theme }: { theme: "light" | "dark" }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 lg:grid-cols-8">
      {colors.map((c) => (
        <li key={c.token}>
          <div
            className="h-14 rounded-control border border-border"
            style={{ background: `var(--${c.token})` }}
          />
          <p className="mt-2 text-small font-medium text-foreground">{c.token}</p>
          <p className="text-small text-muted">{c.role}</p>
          <p className="text-small text-muted tabular-nums">{c[theme]}</p>
        </li>
      ))}
    </ul>
  );
}

/** The same small composition, rendered in a forced theme. */
function ThemePanel({ theme, title }: { theme: "light" | "dark"; title: string }) {
  return (
    <div className={cn(theme, "rounded-card border border-border bg-background p-6 sm:p-8")}>
      <p className="text-small text-muted">{title}</p>
      <p className="mt-4 text-heading font-semibold text-foreground">
        Looking for a summer 2027 internship
      </p>
      <p className="mt-2 text-body text-muted">
        Full-stack work with Spring Boot and React. Read the{" "}
        <a
          href="#projects"
          className="text-accent underline underline-offset-4 hover:text-accent-strong"
        >
          project notes
        </a>{" "}
        or get in touch.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className={buttonVariants({ size: "sm" })}>Contact me</span>
        <Badge>Spring Boot</Badge>
        <Badge variant="accent">Open to work</Badge>
      </div>
      <div className="mt-8">
        <SwatchRow theme={theme} />
      </div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-3 border-t border-border py-6 sm:grid-cols-[10rem_1fr] sm:gap-8">
      <p className="text-small text-muted">{label}</p>
      <div>{children}</div>
    </div>
  );
}

export default function DesignPage() {
  return (
    <>
      <Container className="pt-16 pb-10 sm:pt-20">
        <h1 className="text-title font-semibold">Style tile</h1>
        <p className="mt-3 max-w-2xl text-lead text-pretty text-muted">
          The portfolio’s design system on one page. Use the theme button in the header to check
          every part in dark mode.
        </p>
      </Container>

      {/* Hero sample: the single solid color block. */}
      <Container>
        <div className="rounded-card bg-field px-6 py-14 text-on-field sm:px-12 sm:py-20">
          <p className="text-display font-semibold text-balance">Mohamed Oudaoud</p>
          <p className="mt-6 max-w-2xl text-lead text-pretty text-field-muted">
            Software engineering student at ENSA Agadir. I build full-stack web apps with Spring
            Boot and React, and I’m learning to put AI to work inside them.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="#projects" variant="on-field">
              See projects
            </ButtonLink>
            <button
              type="button"
              className={buttonVariants({
                variant: "ghost",
                className:
                  "border border-field-muted text-on-field hover:bg-on-field hover:text-field",
              })}
            >
              <Download aria-hidden />
              Download CV
            </button>
          </div>
        </div>
        <p className="mt-3 text-small text-muted">
          Hero. The only place a page uses a solid block of color.
        </p>
      </Container>

      <Section
        id="color"
        title="Color"
        description="Ink neutrals with a single blue. Every text pair meets WCAG AA in both themes."
      >
        <div className="grid gap-6">
          <ThemePanel theme="light" title="Light (default)" />
          <ThemePanel theme="dark" title="Dark" />
        </div>
      </Section>

      <Section
        id="type"
        title="Type"
        description="Schibsted Grotesk, a sturdy news grotesk with full French accents. Scale ratio 1.25 from a 17 px body."
      >
        <div className="border-b border-border">
          {typeScale.map((t) => (
            <Row key={t.name} label={`${t.name}, ${t.spec}`}>
              <p className={cn(t.className, "text-pretty")}>{t.sample}</p>
            </Row>
          ))}
        </div>
      </Section>

      <Section
        id="controls"
        title="Controls"
        description="Tight 6 px corners on anything you can press or type into. Focus is a 2 px accent outline."
      >
        <div className="border-b border-border">
          <Row label="Buttons">
            <div className="flex flex-wrap items-center gap-3">
              <Button>Send message</Button>
              <Button variant="secondary">
                <Download aria-hidden />
                Download CV
              </Button>
              <Button variant="ghost">Cancel</Button>
              <Button disabled>Sending…</Button>
              <Button size="sm" variant="secondary">
                Small
              </Button>
            </div>
          </Row>
          <Row label="Link">
            <p>
              Read the{" "}
              <a
                href="#type"
                className="text-accent underline underline-offset-4 hover:text-accent-strong"
              >
                full case study
              </a>{" "}
              for the architecture and trade-offs.
            </p>
          </Row>
          <Row label="Tags">
            <div className="flex flex-wrap gap-2">
              <Badge>Java</Badge>
              <Badge>Spring Boot</Badge>
              <Badge>React</Badge>
              <Badge variant="accent">Open to work</Badge>
            </div>
          </Row>
          <Row label="Fields">
            <div className="grid max-w-xl gap-6">
              <TextField
                label="Email"
                type="email"
                placeholder="you@company.com"
                hint="I reply within two working days."
              />
              <TextField
                label="Message"
                multiline
                defaultValue="Hi"
                error="Write at least 20 characters so I know what it is about."
              />
            </div>
          </Row>
        </div>
      </Section>

      <Section
        id="projects"
        title="Project list"
        description="Projects read as rows, like a CV. Placeholder content."
      >
        <ul className="border-b border-border">
          {sampleProjects.map((p) => (
            <li key={p.title} className="border-t border-border">
              <a
                href="#projects"
                className="group grid gap-4 py-6 sm:grid-cols-[12rem_1fr_auto] sm:items-start sm:gap-8"
              >
                <div aria-hidden className="aspect-[16/10] rounded-card bg-surface-2" />
                <div>
                  <h3 className="text-heading font-semibold underline-offset-4 group-hover:text-accent group-hover:underline">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-muted">{p.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <Badge key={s}>{s}</Badge>
                    ))}
                  </div>
                </div>
                <p className="text-small text-muted tabular-nums">{p.year}</p>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="principles" title="Principles">
        <ul className="max-w-2xl space-y-4">
          {principles.map((p) => (
            <li key={p} className="border-l-2 border-field pl-4 text-pretty">
              {p}
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
