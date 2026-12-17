import type { Locale } from "@/app/i18n";

export type TermsSection = {
  title: string;
  paragraphs: string[];
  list?: string[];
};

export type TermsLabels = {
  eyebrow: string;
  title: string;
  lead: string;
  home: string;
  updated: string;
};

export type TermsContent = {
  labels: TermsLabels;
  sections: TermsSection[];
};

export type TermsByLocale = Record<Locale, TermsContent>;