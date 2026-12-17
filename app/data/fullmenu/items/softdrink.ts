import type { FullMenuItem } from "../types";

export const SOFTDRINK_ITEMS: FullMenuItem[] = [
  {
    id: "non-alc-beer",
    category: "softdrink",
    order: 1,
    image: "/images/fullmenu/non-alc-beer.jpg",
    name: { ja: "ノンアルコールビール", en: "Non-Alcoholic Beer", vi: "Bia không cồn", zh: "无醇啤酒", ko: "무알콜 맥주" },
  },
  {
    id: "orange-juice",
    category: "softdrink",
    order: 2,
    image: "/images/fullmenu/orange-juice.jpg",
    name: { ja: "100%オレンジジュース", en: "100% Orange Juice", vi: "Nước cam ép 100%", zh: "100%橙汁", ko: "100% 오렌지 주스" },
  },
  {
    id: "cola",
    category: "softdrink",
    order: 3,
    image: "/images/fullmenu/cola.jpg",
    name: { ja: "コーラ", en: "Cola", vi: "Coca-Cola", zh: "可乐", ko: "콜라" },
  },
  {
    id: "oolong-tea",
    category: "softdrink",
    order: 4,
    image: "/images/fullmenu/oolong-tea.jpg",
    name: { ja: "ウーロン茶", en: "Oolong Tea", vi: "Trà Ô long", zh: "乌龙茶", ko: "우롱차" },
  },
];