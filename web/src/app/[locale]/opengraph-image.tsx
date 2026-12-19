import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getProfile } from "@/content/profile";
import { routing } from "@/i18n/routing";
import { OgStack, ogStyles, plainText, renderOgCard } from "@/lib/og";
import { ogImageSize } from "@/lib/seo";

// Linked from `pageMetadata()` with a localized alt text.
export const size = ogImageSize;
export const contentType = "image/png";

/** Metadata routes don't inherit the layout's params: render one card per locale at build. */
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/** Social card of the home page (also inherited by the 404 pages). */
export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const profile = getProfile(locale);

  return renderOgCard({
    eyebrow: `${profile.status} · ${profile.location}`,
    children: (
      <OgStack>
        <div style={{ ...ogStyles.title, display: "flex", fontSize: 112 }}>{profile.name}</div>
        <div style={{ ...ogStyles.lead, display: "flex", marginTop: 28, maxWidth: 900 }}>
          {plainText(profile.headline)}
        </div>
      </OgStack>
    ),
  });
}
