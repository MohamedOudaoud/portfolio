import type { Locale } from "@/i18n/routing";
import type { Localized, SkillGroup } from "./types";

/**
 * Technology names are the same in every language, so they are declared once.
 * TODO: keep only what you can discuss in an interview (Phase 14).
 */
const items = {
  backend: ["Java", "Spring Boot", "Spring Security", "REST APIs", "PostgreSQL", "TODO"],
  frontend: ["TypeScript", "React", "Next.js", "Tailwind CSS", "TODO"],
  ai: ["Spring AI", "RAG", "TODO"],
  devops: ["Git", "Docker", "GitHub Actions", "Linux", "TODO"],
} as const satisfies Record<SkillGroup["id"], readonly string[]>;

const labels = {
  en: { backend: "Backend", frontend: "Frontend", ai: "AI", devops: "DevOps & tools" },
  fr: { backend: "Backend", frontend: "Frontend", ai: "IA", devops: "DevOps & outils" },
} satisfies Localized<Record<SkillGroup["id"], string>>;

const order: SkillGroup["id"][] = ["backend", "frontend", "ai", "devops"];

export function getSkillGroups(locale: Locale): SkillGroup[] {
  return order.map((id) => ({ id, label: labels[locale][id], items: items[id] }));
}
