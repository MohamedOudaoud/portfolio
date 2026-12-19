import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

// `not-found.tsx` metadata only applies when a page with its own metadata
// calls `notFound()`; this route has to give the 404 its title itself.
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("notFound");
  return { title: t("metaTitle"), robots: { index: false } };
}

/**
 * Catches every URL that matches no other route, so unknown pages render the
 * localized `[locale]/not-found.tsx` inside the site layout.
 */
export default function CatchAll() {
  notFound();
}
