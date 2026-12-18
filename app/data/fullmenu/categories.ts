import type { FullMenuCategory } from "./types";

export const FULL_MENU_CATEGORIES: FullMenuCategory[] = [
  {
    id: "lunch",
    order: 1,
    label: {
      ja: "ランチメニュー",
      en: "Lunch Menu",
      vi: "Menu Trưa",
      zh: "午餐菜单",
      ko: "런치 메뉴",
    },
    note: {
      ja: "平日 AM10:30〜PM4:00 ／ 土日・祝祭日 AM10:30〜PM2:00",
      en: "Weekdays 10:30–16:00 / Weekends & Holidays 10:30–14:00",
      vi: "Ngày thường 10:30–16:00 / T7, CN & Lễ 10:30–14:00",
      zh: "平日 10:30～16:00 ／ 周末及节假日 10:30～14:00",
      ko: "평일 10:30~16:00 / 주말·공휴일 10:30~14:00",
    },
  },
  {
    id: "recommended",
    order: 2,
    label: { ja: "おすすめ", en: "Recommended", vi: "Đề xuất", zh: "推荐", ko: "추천" },
  },
  {
    id: "kokusan",
    order: 3,
    label: { ja: "国産豚", en: "Domestic Pork", vi: "Thịt heo Nhật", zh: "国产猪", ko: "국산 돼지" },
  },
  {
    id: "kurobuta",
    order: 4,
    label: { ja: "黒豚", en: "Kurobuta Pork", vi: "Heo đen Kurobuta", zh: "黑猪", ko: "흑돼지" },
    subLabel: {
      ja: "限定 鹿児島黒豚シリーズ",
      en: "Limited Kagoshima Kurobuta Series",
      vi: "Dòng heo đen Kagoshima giới hạn",
      zh: "限定 鹿儿岛黑猪系列",
      ko: "한정 가고시마 흑돼지 시리즈",
    },
  },
  {
    id: "side",
    order: 5,
    label: {
      ja: "おつまみ",
      en: "Sides",
      vi: "Đồ ăn kèm",
      zh: "下酒菜・小食",
      ko: "안주·사이드",
    },
  },
  {
    id: "alcohol",
    order: 6,
    label: { ja: "お酒", en: "Alcohol", vi: "Đồ uống có cồn", zh: "酒类", ko: "주류" },
  },
  {
    id: "softdrink",
    order: 7,
    label: { ja: "ソフトドリンク", en: "Soft Drinks", vi: "Nước ngọt", zh: "无酒精饮品", ko: "소프트 드링크" },
  },
];