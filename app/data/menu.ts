import type { Locale } from "../i18n";

type LocalizedText = Record<Locale, string>;

export type MenuBadge =
  | "bestSeller"
  | "recommended"
  | "new"
  | "top1"
  | "takeout"
  | "kobachi";

export type AllergenKey =
  | "pork"
  | "wheat"
  | "egg"
  | "milk"
  | "soy"
  | "shrimp"
  | "apple"
  | "sesame";

export const allergenLabels: Record<AllergenKey, LocalizedText> = {
  pork: {
    ja: "豚肉",
    en: "Pork",
    vi: "Thịt heo",
    zh: "猪肉",
    ko: "돼지고기",
  },
  wheat: {
    ja: "小麦",
    en: "Wheat",
    vi: "Lúa mì",
    zh: "小麦",
    ko: "밀",
  },
  egg: {
    ja: "卵",
    en: "Egg",
    vi: "Trứng",
    zh: "鸡蛋",
    ko: "계란",
  },
  milk: {
    ja: "乳成分",
    en: "Milk / Dairy",
    vi: "Sữa / Bơ phô mai",
    zh: "乳制品",
    ko: "유제품",
  },
  soy: {
    ja: "大豆",
    en: "Soy",
    vi: "Đậu nành",
    zh: "大豆",
    ko: "대두",
  },
  shrimp: {
    ja: "えび",
    en: "Shrimp / Prawn",
    vi: "Tôm",
    zh: "虾",
    ko: "새우",
  },
  apple: {
    ja: "りんご",
    en: "Apple",
    vi: "Táo",
    zh: "苹果",
    ko: "사과",
  },
  sesame: {
    ja: "ごま",
    en: "Sesame",
    vi: "Mè / Vừng",
    zh: "芝麻",
    ko: "참깨",
  },
};

export const badgeLabels: Record<MenuBadge, LocalizedText> = {
  bestSeller: {
    ja: "人気",
    en: "Popular",
    vi: "Bán chạy",
    zh: "热销",
    ko: "인기",
  },
  recommended: {
    ja: "おすすめ",
    en: "Chef's Pick",
    vi: "Đề xuất",
    zh: "推荐",
    ko: "추천",
  },
  new: {
    ja: "新作",
    en: "New",
    vi: "Mới",
    zh: "新品",
    ko: "신메뉴",
  },
  top1: {
    ja: "No.1",
    en: "No.1",
    vi: "Số 1",
    zh: "第1名",
    ko: "1위",
  },
  takeout: {
    ja: "持ち帰り",
    en: "Takeout",
    vi: "Mang về",
    zh: "外带",
    ko: "포장",
  },
  kobachi: {
    ja: "小鉢付",
    en: "Side Dish",
    vi: "Kèm đồ phụ",
    zh: "附小菜",
    ko: "반찬 포함",
  },
};

export type MenuPreviewItem = {
  id: string;
  name: LocalizedText;
  image: string;
  href: string;
  prices: {
    teishoku?: string;
    tanpin?: string;
  };
  description?: LocalizedText;
  badges?: MenuBadge[];
  note?: LocalizedText;
  allergens?: AllergenKey[];
  allergenNote?: LocalizedText;
  isFeatured?: boolean;
};

export const menuPreviewItems: MenuPreviewItem[] = [
  // 01. 黒豚ヒレかつ
  {
    id: "kurobuta-hire",
    name: {
      ja: "鹿児島県産 黒豚ヒレかつ",
      en: "Kagoshima Kurobuta Pork Tenderloin Cutlet",
      vi: "Tonkatsu thăn nội heo đen Kagoshima",
      zh: "鹿儿岛黑猪菲力炸猪排",
      ko: "가고시마산 흑돼지 안심카츠",
    },
    image: "kurobuta-hire.jpg",
    href: "/menu#tonkatsu",
    prices: { teishoku: "¥3,200", tanpin: "¥2,700" },
    description: {
      ja: "小鉢付・テイクアウト可。厳選された鹿児島黒豚のきめ細かい旨みをご堪能ください。",
      en: "Made with premium Kagoshima Kurobuta pork tenderloin. Served with a small side dish. Takeout available.",
      vi: "Sử dụng phần thăn nội mềm ngon của heo đen Kagoshima tuyển chọn. Kèm món ăn phụ. Có phục vụ mang về.",
      zh: "选用优质鹿儿岛黑猪菲力肉，肉质细嫩、风味浓郁。附小菜，可外带。",
      ko: "엄선한 가고시마산 흑돼지 안심으로 만든 카츠입니다. 작은 곁들임 반찬이 제공되며 포장도 가능합니다.",
    },
    badges: ["bestSeller", "kobachi", "takeout"],
    note: {
      ja: "限定 鹿児島黒豚シリーズ",
      en: "Kagoshima Kurobuta Special Selection",
      vi: "Đặc tuyển heo đen Kagoshima",
      zh: "鹿儿岛黑猪精选系列",
      ko: "가고시마 흑돼지 특별 메뉴",
    },
    allergens: ["pork", "wheat", "egg", "soy", "apple"],
    allergenNote: {
      ja: "黒豚ヒレ肉の衣（パン粉・バッター）に小麦・卵、ソースやタレに大豆・りんごが含まれます。小鉢の内容によりごま等が加わる場合があります。",
      en: "The panko/batter coating contains wheat and eggs; house sauces typically include soy and apple. Small side dishes may add sesame.",
      vi: "Lớp áo chiên có lúa mì và trứng; sốt ăn kèm thường có đậu nành và táo. Món tiểu phẩm (小鉢) có thể thêm mè tùy ngày.",
      zh: "炸衣含小麦与鸡蛋，酱汁多含大豆与苹果；小菜视当日内容可能含芝麻。",
      ko: "튀김옷에 밀·계란, 소스에 대두·사과가 포함될 수 있으며 소반찬에 따라 참깨가 더해질 수 있습니다.",
    },
    isFeatured: true,
  },

  // 02. 黒豚ロースかつ
  {
    id: "kurobuta-rosu",
    name: {
      ja: "鹿児島県産 黒豚ロースかつ",
      en: "Kagoshima Kurobuta Pork Loin Cutlet",
      vi: "Tonkatsu thăn ngoại heo đen Kagoshima",
      zh: "鹿儿岛黑猪里脊炸猪排",
      ko: "가고시마산 흑돼지 등심카츠",
    },
    image: "kurobuta-rosu.jpg",
    href: "/menu#tonkatsu",
    prices: { teishoku: "¥2,980", tanpin: "¥2,480" },
    description: {
      ja: "小鉢付・テイクアウト可。甘みのある上質な脂とジューシーな肉質。",
      en: "Premium Kagoshima Kurobuta pork loin with rich flavor, juicy meat and naturally sweet marbling. Served with a small side dish. Takeout available.",
      vi: "Thịt thăn ngoại heo đen Kagoshima có vân mỡ béo thơm, vị ngọt tự nhiên và thịt mọng nước. Kèm món ăn phụ. Có phục vụ mang về.",
      zh: "鹿儿岛黑猪优质里脊，油脂甘香，肉质鲜嫩多汁。附小菜，可外带。",
      ko: "고급스러운 지방의 고소한 풍미와 촉촉한 육즙이 특징인 가고시마산 흑돼지 등심카츠입니다. 작은 곁들임 반찬이 제공되며 포장도 가능합니다.",
    },
    badges: ["bestSeller", "kobachi", "takeout"],
    note: {
      ja: "限定 鹿児島黒豚シリーズ",
      en: "Kagoshima Kurobuta Special Selection",
      vi: "Đặc tuyển heo đen Kagoshima",
      zh: "鹿儿岛黑猪精选系列",
      ko: "가고시마 흑돼지 특별 메뉴",
    },
    allergens: ["pork", "wheat", "egg", "soy", "apple"],
    allergenNote: {
      ja: "黒豚ロースの衣に小麦・卵、ソースに大豆・りんごを使用。脂身が多い部位のため、小鉢とあわせて内容をご確認ください。",
      en: "Coating contains wheat and eggs; sauce contains soy and apple. Check with staff for the daily small side dish.",
      vi: "Lớp áo có lúa mì và trứng, sốt có đậu nành và táo. Nên xác nhận lại thành phần món phụ theo ngày.",
      zh: "炸衣含小麦与鸡蛋，酱汁含大豆与苹果；当日小菜成分请以现场为准。",
      ko: "튀김옷에 밀·계란, 소스에 대두·사과가 포함되며 당일 소반찬 구성을 확인해 주세요.",
    },
    isFeatured: true,
  },

  // 03. 丸ひれかつ（マルロク）
  {
    id: "maru-hire",
    name: {
      ja: "丸ひれかつ（マルロク）",
      en: "Maru-Hire Pork Tenderloin Cutlet (Maruroku)",
      vi: "Tonkatsu thăn nội nguyên miếng Maru-Hire (Maruroku)",
      zh: "丸六特色整块菲力炸猪排",
      ko: "마루히레카츠 (마루로쿠)",
    },
    image: "maru-hire.jpg",
    href: "/menu#tonkatsu",
    prices: { teishoku: "¥2,580", tanpin: "¥2,080" },
    description: {
      ja: "厳選国産豚のひれ肉を高温でさっと揚げ、オーブンで焼き上げました。香ばしい旨さをご堪能下さい。当店自慢の逸品です。",
      en: "Carefully selected Japanese pork tenderloin, lightly deep-fried at high temperature and finished in the oven. Crispy on the outside and tender inside. One of our signature dishes.",
      vi: "Thăn nội heo Nhật Bản tuyển chọn, được chiên nhanh ở nhiệt độ cao rồi hoàn thiện bằng lò nướng. Vỏ ngoài thơm giòn, bên trong mềm ngọt. Một trong những món đặc trưng của nhà hàng.",
      zh: "严选日本国产猪菲力肉，高温快速油炸后再以烤箱烘烤。外层香酥，内里鲜嫩，是本店引以为傲的招牌料理。",
      ko: "엄선한 일본산 돼지고기 안심을 고온에서 빠르게 튀긴 뒤 오븐에서 마무리했습니다. 겉은 바삭하고 속은 부드러운 니이무라의 대표 메뉴입니다.",
    },
    badges: ["bestSeller", "takeout"],
    allergens: ["pork", "wheat", "egg", "soy", "apple"],
    allergenNote: {
      ja: "国産ひれ肉のパン粉衣に小麦・卵、とんかつソースに大豆・りんごが含まれます。",
      en: "Panko breading contains wheat and eggs; tonkatsu sauce contains soy and apple.",
      vi: "Vỏ panko có lúa mì và trứng; sốt tonkatsu có đậu nành và táo.",
      zh: "面包糠炸衣含小麦与鸡蛋，猪排酱含大豆与苹果。",
      ko: "빵가루 튀김옷에 밀·계란, 돈카츠 소스에 대두·사과가 포함됩니다.",
    },
    isFeatured: true,
  },

  // 04. ロースかつ
  {
    id: "rosu-katsu",
    name: {
      ja: "ロースかつ",
      en: "Pork Loin Cutlet (150g)",
      vi: "Tonkatsu thăn ngoại (150g)",
      zh: "猪里脊炸猪排（150克）",
      ko: "돼지고기 등심카츠 (150g)",
    },
    image: "rosu-katsu.jpg",
    href: "/menu#tonkatsu",
    prices: { teishoku: "¥2,380", tanpin: "¥1,880" },
    description: {
      ja: "とんかつの旨さを素直に味わうなら、やっぱりロースかつ。特選ロース肉に自家製ソースが程よく合います。お肉150g。",
      en: "A classic Japanese pork cutlet made with 150g of selected pork loin. Enjoy its rich flavor with our homemade tonkatsu sauce.",
      vi: "Món tonkatsu truyền thống với 150g thịt thăn ngoại tuyển chọn, kết hợp cùng nước sốt tonkatsu nhà làm đậm đà.",
      zh: "经典日式炸猪排，选用150克优质猪里脊，搭配本店自制炸猪排酱汁，风味更加出众。",
      ko: "엄선한 돼지고기 등심 150g으로 만든 정통 돈카츠입니다. 니이무라 특제 돈카츠 소스와 함께 즐겨보세요.",
    },
    badges: ["bestSeller", "takeout"],
    allergens: ["pork", "wheat", "egg", "soy", "apple"],
    allergenNote: {
      ja: "ロース肉の衣に小麦・卵、自家製ソースに大豆・りんごが含まれます。",
      en: "Cutlet coating contains wheat and eggs; house sauce contains soy and apple.",
      vi: "Lớp áo có lúa mì và trứng; sốt nhà làm có đậu nành và táo.",
      zh: "炸衣含小麦与鸡蛋，自制酱汁含大豆与苹果。",
      ko: "튀김옷에 밀·계란, 특제 소스에 대두·사과가 포함됩니다.",
    },
    isFeatured: true,
  },

  // 05. 海老フライ
  {
    id: "ebi-fry",
    name: {
      ja: "海老フライ",
      en: "Japanese-Style Breaded Fried Prawns",
      vi: "Tôm chiên xù kiểu Nhật",
      zh: "日式炸虾",
      ko: "일본식 새우튀김",
    },
    image: "ebi-fry.jpg",
    href: "/menu#tonkatsu",
    prices: { teishoku: "¥2,180", tanpin: "¥1,680" },
    description: {
      ja: "にいむらオリジナル（カット）です。ご賞味ください。",
      en: "Niimura's original-style breaded fried prawns, prepared with a special cut for a distinctive texture. Please enjoy.",
      vi: "Tôm chiên xù theo phong cách riêng của Niimura, được chế biến với cách cắt đặc biệt để tạo kết cấu hấp dẫn.",
      zh: "新村原创风味炸虾，采用特别的切法，带来独特的口感。欢迎品尝。",
      ko: "니이무라만의 특별한 손질 방식으로 바삭하게 튀겨낸 오리지널 새우튀김입니다.",
    },
    allergens: ["shrimp", "wheat", "egg", "soy"],
    allergenNote: {
      ja: "主原料のえびに加え、衣に小麦・卵、タルタルやソース類を使う場合は卵・乳・大豆が含まれることがあります。",
      en: "Contains shrimp, wheat, and eggs; tartar or dipping sauces may add milk and soy.",
      vi: "Chứa tôm, lúa mì và trứng; nếu dùng kèm sốt tartar/nước chấm có thể có thêm sữa và đậu nành.",
      zh: "含虾、小麦与鸡蛋；若搭配塔塔酱或蘸料可能含乳制品与大豆。",
      ko: "새우·밀·계란이 포함되며 타르타르/소스류 곁들임 시 유제품·대두가 포함될 수 있습니다.",
    },
    isFeatured: true,
  },

  // 06. にいむらミックス
  {
    id: "niimura-mix",
    name: {
      ja: "にいむらミックス",
      en: "Niimura Mixed Platter",
      vi: "Set tổng hợp Niimura",
      zh: "新村什锦拼盘",
      ko: "니이무라 모둠카츠",
    },
    image: "niimura-mix.jpg",
    href: "/menu#tonkatsu",
    prices: { teishoku: "¥2,850", tanpin: "¥2,350" },
    description: {
      ja: "とろけるチーズをはさんだジューシーなメンチかつに、やわらかなひれかつと海老フライを添えた、ボリューム満点の盛合せです。",
      en: "A generous combination of a juicy cheese-stuffed minced pork cutlet, tender pork tenderloin cutlet and crispy fried prawn.",
      vi: "Set gồm thịt heo băm chiên xù nhân phô mai tan chảy, thăn nội heo mềm ngọt và tôm chiên giòn hấp dẫn.",
      zh: "汇集芝士夹心炸肉饼、鲜嫩菲力炸猪排和香脆炸虾的丰盛拼盘，一次品尝多种美味。",
      ko: "녹아내리는 치즈를 넣은 촉촉한 멘치카츠와 부드러운 안심카츠, 바삭한 새우튀김을 한 번에 즐길 수 있는 푸짐한 모둠 메뉴입니다.",
    },
    badges: ["recommended"],
    allergens: ["pork", "shrimp", "wheat", "egg", "milk", "soy", "apple"],
    allergenNote: {
      ja: "チーズメンチに乳成分・豚肉、海老フライにえび、各衣に小麦・卵、ソースに大豆・りんごが含まれます。",
      en: "Covers the widest range: milk (cheese menchi), shrimp (prawn), pork, wheat, eggs, soy, and apple.",
      vi: "Bao gồm nhiều nhóm nhất: sữa (menchi phô mai), tôm, thịt heo, lúa mì, trứng, đậu nành và táo.",
      zh: "涵盖较广：芝士肉饼含乳制品，炸虾含虾，另含猪肉、小麦、鸡蛋、大豆与苹果。",
      ko: "치즈멘치의 유제품, 새우튀김의 새우를 포함해 돼지고기·밀·계란·대두·사과가 해당됩니다.",
    },
    isFeatured: true,
  },

  // 07. 黒豚ロースカツカレー
  {
    id: "kurobuta-curry",
    name: {
      ja: "黒豚ロースカツカレー",
      en: "Kurobuta Pork Loin Katsu Curry",
      vi: "Cà ri tonkatsu thăn ngoại heo đen",
      zh: "黑猪里脊炸猪排咖喱饭",
      ko: "흑돼지 등심카츠 카레",
    },
    image: "kurobuta-curry.jpg",
    href: "/menu#curry",
    prices: { teishoku: "¥2,200", tanpin: "¥1,900" },
    description: {
      ja: "黒豚を使用したカツとカレーを組み合わせた、黒豚カツカレー。黒豚ならではの旨みと、カレーの味わいを一緒にお楽しみいただけます。",
      en: "Crispy Kagoshima Kurobuta pork loin cutlet served with rich, flavorful Japanese curry.",
      vi: "Thăn ngoại heo đen Kagoshima chiên xù giòn rụm, ăn kèm sốt cà ri Nhật Bản đậm đà.",
      zh: "香脆的鹿儿岛黑猪里脊炸猪排，搭配浓郁日式咖喱，尽享黑猪肉的独特风味。",
      ko: "바삭하게 튀긴 가고시마산 흑돼지 등심카츠에 진한 일본식 카레를 곁들인 메뉴입니다.",
    },
    badges: ["recommended"],
    allergens: ["pork", "wheat", "egg", "milk", "soy"],
    allergenNote: {
      ja: "カツの衣に小麦・卵、カレールーに小麦・乳成分・大豆・豚肉由来原料が含まれる場合があります。",
      en: "Cutlet coating has wheat and eggs; curry roux may contain wheat, dairy, soy, and pork extracts.",
      vi: "Lớp áo có lúa mì và trứng; sốt cà ri có thể chứa lúa mì, sữa, đậu nành và chiết xuất heo.",
      zh: "炸衣含小麦与鸡蛋；咖喱块可能含小麦、乳制品、大豆及猪肉提取物。",
      ko: "튀김옷에 밀·계란이 들어가며 카레 루에 밀·유제품·대두·돼지고기 성분이 포함될 수 있습니다.",
    },
    isFeatured: true,
  },
];