import type messages from "../../messages/en.json";
import type { routing } from "./routing";

// Types `useTranslations`/`getTranslations` keys and `useLocale()` against the
// English messages, so a missing or misspelled key fails `pnpm typecheck`.
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
