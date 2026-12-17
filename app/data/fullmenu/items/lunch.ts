import type { FullMenuItem } from "../types";

export const LUNCH_ITEMS: FullMenuItem[] = [
  {
    id: "lunch-a-rosu",
    category: "lunch",
    order: 1,
    image: "/images/fullmenu/lunch-a-rosu.jpg",
    name: {
      ja: "Aランチ（ロースかつランチ）",
      en: "Lunch A (Loin Cutlet Set)",
      vi: "Lunch A (Thịt thăn heo Rosu)",
      zh: "A午餐（猪里脊排套餐）",
      ko: "A런치 (등심카츠 런치)",
    },
    description: {
      ja: "脂身あり。いわゆるとんかつです。",
      en: "Classic pork loin cutlet with rich marbling.",
      vi: "Có phần mỡ béo ngậy, hương vị Tonkatsu cổ điển.",
      zh: "带有些许肥肉，是最经典的日式炸猪排。",
      ko: "적당한 지방이 있는 정통 등심 돈카츠입니다.",
    },
  },
  {
    id: "lunch-b-hire",
    category: "lunch",
    order: 2,
    image: "/images/fullmenu/lunch-b-hire.jpg",
    name: {
      ja: "Bランチ（ひれかつランチ）",
      en: "Lunch B (Tenderloin Cutlet Set)",
      vi: "Lunch B (Thịt phi lê Hire)",
      zh: "B午餐（猪菲力排套餐）",
      ko: "B런치 (안심카츠 런치)",
    },
    description: {
      ja: "脂身がなく、あっさり召し上がれます。",
      en: "Lean and tender pork tenderloin cutlet with a light finish.",
      vi: "Không mỡ, mềm ngọt và thanh nhẹ dễ ăn.",
      zh: "几乎没有肥肉，口感清爽嫩滑。",
      ko: "지방이 적고 담백하게 즐기실 수 있습니다.",
    },
  },
];