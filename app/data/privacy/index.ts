import type { Locale } from "@/app/i18n";
import ja from "./ja";
import en from "./en";
import vi from "./vi";
import zh from "./zh";
import ko from "./ko";
import type { PrivacyByLocale } from "./types";

export const PRIVACY_BY_LOCALE: PrivacyByLocale = {
  ja,
  en,
  vi,
  zh,
  ko,
};

export const PRIVACY_SUPPORTED_LOCALES: Locale[] = [
  "ja",
  "en",
  "vi",
  "zh",
  "ko",
];

export type {
  PrivacySection,
  PrivacyContent,
  PrivacyByLocale,
} from "./types";