import type { Locale } from "@/app/i18n";

export type LocalizedText = Record<Locale, string>;

export type MenuBadge =
  | "bestSeller"
  | "recommended"
  | "new"
  | "takeout"
  | "kobachi";

export type MenuCategoryId =
  | "lunch"
  | "recommended"
  | "kurobuta"
  | "kokusan"
  | "side"
  | "alcohol"
  | "softdrink";

export interface FullMenuCategory {
  id: MenuCategoryId;
  order: number;
  label: LocalizedText;
  subLabel?: LocalizedText;
  note?: LocalizedText;
}

export interface FullMenuItem {
  id: string;
  category: MenuCategoryId;
  order: number;
  subGroup?: LocalizedText;
  name: LocalizedText;
  description?: LocalizedText;
  badges?: MenuBadge[];
  isFeatured?: boolean;
  meta?: string;
  prices?: {
    teishoku?: string;
    tanpin?: string;
    single?: string;
  };
  /** Đường dẫn ảnh: ví dụ "/images/fullmenu/rosu-katsu.jpg" */
  image?: string;
}