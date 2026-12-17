import type { Locale } from "@/app/i18n";

export type PaymentGroup = {
  title: string;
  subtitle: string;
  methods: string[];
};

export type PaymentContent = {
  eyebrow: string;
  title: string;
  description: string;
  groups: PaymentGroup[];
  note: string;
};

export type PaymentByLocale = Record<Locale, PaymentContent>;