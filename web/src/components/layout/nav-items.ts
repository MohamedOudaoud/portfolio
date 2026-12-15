import type { SectionId } from "@/lib/site";

// English labels for now; moved to next-intl messages in Phase 3.
export const navItems: { id: SectionId; label: string }[] = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
