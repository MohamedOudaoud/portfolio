import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { MotionProvider } from "@/components/motion/motion-provider";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { routing } from "@/i18n/routing";
import { site, siteUrl } from "@/lib/site";
import "../globals.css";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin", "latin-ext"],
});

/** Prerender every page once per locale. */
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/**
 * Defaults for every page. Indexable pages replace title, alternates and the
 * social cards with `pageMetadata()` from `@/lib/seo`.
 */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("metadata");
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t("title"), template: `%s · ${site.name}` },
    description: t("description"),
    applicationName: site.name,
    authors: [{ name: site.name, url: siteUrl }],
    creator: site.name,
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#111024" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
};

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = await rootLocale();
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations("common");

  return (
    // next-themes sets the theme class on <html> before hydration.
    <html lang={locale} suppressHydrationWarning className={schibsted.variable}>
      <body className="flex min-h-dvh flex-col">
        <noscript>
          {/* Scroll reveals start hidden and need JavaScript to appear. */}
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <NextIntlClientProvider>
          <ThemeProvider>
            <MotionProvider>
              <a
                href="#content"
                className="sr-only z-[100] rounded-control bg-accent px-4 py-2 text-small font-medium text-accent-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
              >
                {t("skipToContent")}
              </a>
              <Header />
              <main id="content" className="flex-1">
                {children}
              </main>
              <Footer />
            </MotionProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
        {/* Cookieless page views. The script is served by Vercel, so skip it elsewhere. */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
