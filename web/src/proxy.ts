import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/**
 * Locale routing: rewrites `/…` to the English route internally and redirects
 * `/en/…` to `/…`, so English URLs never carry a prefix.
 */
export default createMiddleware(routing);

export const config = {
  // Everything except Next internals, Vercel internals and files with an extension.
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
