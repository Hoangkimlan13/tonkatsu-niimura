import type { Locale } from "@/app/i18n";
import ja from "./ja";
import en from "./en";
import vi from "./vi";
import zh from "./zh";
import ko from "./ko";
import type { PaymentByLocale } from "./types";

export const PAYMENT_BY_LOCALE: PaymentByLocale = {
  ja,
  en,
  vi,
  zh,
  ko,
};

export const PAYMENT_SUPPORTED_LOCALES: Locale[] = [
  "ja",
  "en",
  "vi",
  "zh",
  "ko",
];

export type {
  PaymentGroup,
  PaymentContent,
  PaymentByLocale,
} from "./types";