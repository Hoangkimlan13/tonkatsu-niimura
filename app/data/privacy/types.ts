import type { Locale } from "@/app/i18n";

export type PrivacySection = {
  title: string;
  paragraphs: string[];
  list?: string[];
  note?: string;
  contact?: boolean;
};

export type PrivacyContent = {
  eyebrow: string;
  title: string;
  lead: string;
  home: string;
  updated: string;
  businessLabel: string;
  businessName: string;
  addressLabel: string;
  address: string;
  contactLabel: string;
  contact: string;
  sections: PrivacySection[];
};

export type PrivacyByLocale = Record<Locale, PrivacyContent>;