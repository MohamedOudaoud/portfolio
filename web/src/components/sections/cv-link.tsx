import { Download } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { type ButtonVariant, buttonVariants } from "@/components/ui/button";
import type { Locale } from "@/i18n/routing";
import { getCv } from "@/lib/cv";

type CvLinkProps = { locale: Locale; variant?: ButtonVariant; className?: string };

/**
 * Downloads the CV in the page's language. A plain `<a download>`, not
 * `next/link`: the PDF is a static file, not a route to prefetch.
 */
export async function CvLink({ locale, variant, className }: CvLinkProps) {
  const t = await getTranslations("common");
  const cv = getCv(locale);
  return (
    <a
      href={cv.href}
      download={cv.filename}
      type="application/pdf"
      className={buttonVariants({ variant, className })}
    >
      <Download aria-hidden />
      {t("downloadCv")}
    </a>
  );
}
