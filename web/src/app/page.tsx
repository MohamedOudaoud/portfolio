import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

// TEMPORARY home page. The design system is reviewed at /design;
// the real home sections replace this file in Phase 5.

const anchors = [
  ["about", "About"],
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["contact", "Contact"],
] as const;

export default function Home() {
  return (
    <>
      <Container className="py-24 sm:py-32">
        <h1 className="max-w-3xl text-title font-semibold text-balance">
          The home page is being rebuilt.
        </h1>
        <p className="mt-4 max-w-xl text-lead text-muted">
          Review the design system on the{" "}
          <Link
            href="/design"
            className="text-accent underline underline-offset-4 hover:text-accent-strong"
          >
            style tile
          </Link>
          .
        </p>
      </Container>
      {anchors.map(([id, title]) => (
        <Section key={id} id={id} title={title} className="py-10 sm:py-12" />
      ))}
    </>
  );
}
