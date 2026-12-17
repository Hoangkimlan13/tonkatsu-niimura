import type { Locale } from "@/app/i18n";
import ja from "./ja";
import en from "./en";
import vi from "./vi";
import zh from "./zh";
import ko from "./ko";
import type { TermsByLocale } from "./types";

export const TERMS_BY_LOCALE: TermsByLocale = {
  ja,
  en,
  vi,
  zh,
  ko,
};

export const TERMS_SUPPORTED_LOCALES: Locale[] = [
  "ja",
  "en",
  "vi",
  "zh",
  "ko",
];

export type { TermsSection, TermsLabels, TermsContent } from "./types";