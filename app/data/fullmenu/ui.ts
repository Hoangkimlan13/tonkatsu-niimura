import type { Locale } from "@/app/i18n";
import type { MenuBadge } from "./types";

export const FULL_MENU_UI: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    all: string;
    teishokuNoteTitle: string;
    teishokuNoteDesc: string;
    lunchHoursTitle: string;
    lunchWeekday: string;
    lunchWeekend: string;
    badges: Record<MenuBadge, string>;
    teishoku: string;
    tanpin: string;
    empty: string;
    storeInfoBtn: string;
    phoneLabel: string;
    phoneHours: string;
    backHome: string;
    loadMore: string;
    shownCount: (shown: number, total: number) => string;
  }
> = {
  ja: {
    eyebrow: "MENU",
    title: "すべてのメニュー",
    subtitle: "こだわりのとんかつを、ぜひご堪能ください。",
    all: "すべて",
    teishokuNoteTitle: "定食のご案内",
    teishokuNoteDesc:
      "定食は、ごはん・味噌汁・つけもの付き。キャベツ・ライスのおかわり無料です。",
    lunchHoursTitle: "ランチタイム",
    lunchWeekday: "平日 AM10:30〜PM4:00まで",
    lunchWeekend: "土日・祝祭日 AM10:30〜PM2:00まで",
    badges: {
      bestSeller: "売れ筋",
      recommended: "おすすめ",
      new: "新メニュー",
      takeout: "テイクアウト可",
      kobachi: "小鉢付",
    },
    teishoku: "定食",
    tanpin: "単品",
    empty: "該当するメニューはありません。",
    storeInfoBtn: "店舗情報を見る",
    phoneLabel: "03-3200-5900",
    phoneHours: "（受付時間 11:00〜23:00）",
    backHome: "トップページへ戻る",
    loadMore: "もっと見る",
    shownCount: (shown, total) => `${shown} / ${total} 品を表示中`,
  },
  en: {
    eyebrow: "MENU",
    title: "Our Full Menu",
    subtitle: "Savor our signature tonkatsu crafted with passion since 1961.",
    all: "All",
    teishokuNoteTitle: "Set Meal (Teishoku)",
    teishokuNoteDesc:
      "Set meals include rice, miso soup, and pickles. Free refills on shredded cabbage and rice.",
    lunchHoursTitle: "Lunch Hours",
    lunchWeekday: "Weekdays 10:30 AM – 4:00 PM",
    lunchWeekend: "Weekends & Holidays 10:30 AM – 2:00 PM",
    badges: {
      bestSeller: "Popular",
      recommended: "Recommended",
      new: "New",
      takeout: "Takeout",
      kobachi: "Small Side",
    },
    teishoku: "Set",
    tanpin: "À la carte",
    empty: "No items in this category.",
    storeInfoBtn: "Store Info",
    phoneLabel: "03-3200-5900",
    phoneHours: "(11:00 – 23:00)",
    backHome: "Back to Home",
    loadMore: "Load more",
    shownCount: (shown, total) => `Showing ${shown} / ${total} items`,
  },
  vi: {
    eyebrow: "MENU",
    title: "Toàn bộ thực đơn",
    subtitle: "Thưởng thức hương vị Tonkatsu truyền thống tinh tuyển tại Niimura.",
    all: "Tất cả",
    teishokuNoteTitle: "Lưu ý Set cơm (定食)",
    teishokuNoteDesc:
      "Set cơm (定食) bao gồm cơm, súp miso và dưa muối. Miễn phí thêm bắp cải và cơm.",
    lunchHoursTitle: "Giờ phục vụ Lunch",
    lunchWeekday: "Ngày thường: 10:30 – 16:00",
    lunchWeekend: "Thứ 7, CN & Ngày lễ: 10:30 – 14:00",
    badges: {
      bestSeller: "Bán chạy",
      recommended: "Đề xuất",
      new: "Món mới",
      takeout: "Mang về",
      kobachi: "Kèm món phụ",
    },
    teishoku: "Set cơm",
    tanpin: "Món lẻ",
    empty: "Chưa có món trong danh mục này.",
    storeInfoBtn: "Xem cửa hàng",
    phoneLabel: "03-3200-5900",
    phoneHours: "(Tiếp nhận 11:00 – 23:00)",
    backHome: "Về trang chủ",
    loadMore: "Xem thêm món",
    shownCount: (shown, total) => `Đang hiển thị ${shown} / ${total} món`,
  },
  zh: {
    eyebrow: "MENU",
    title: "全部菜单",
    subtitle: "敬请品尝新村匠心制作的招牌炸猪排。",
    all: "全部",
    teishokuNoteTitle: "套餐说明",
    teishokuNoteDesc: "套餐附赠米饭、味增汤和腌菜。卷心菜与米饭免费续加。",
    lunchHoursTitle: "午餐时间",
    lunchWeekday: "平日 10:30～16:00",
    lunchWeekend: "周末及节假日 10:30～14:00",
    badges: {
      bestSeller: "热卖",
      recommended: "推荐",
      new: "新品",
      takeout: "可外带",
      kobachi: "附小菜",
    },
    teishoku: "套餐",
    tanpin: "单点",
    empty: "该分类暂无菜品。",
    storeInfoBtn: "查看门店信息",
    phoneLabel: "03-3200-5900",
    phoneHours: "（受理时间 11:00～23:00）",
    backHome: "返回首页",
    loadMore: "加载更多",
    shownCount: (shown, total) => `已显示 ${shown} / ${total} 项`,
  },
  ko: {
    eyebrow: "MENU",
    title: "전체 메뉴",
    subtitle: "니이무라의 정성이 담긴 정통 돈카츠를 즐겨보세요.",
    all: "전체",
    teishokuNoteTitle: "정식 안내",
    teishokuNoteDesc:
      "정식에는 밥, 미소된장국, 절임이 포함됩니다. 양배추와 밥 리필이 무료입니다.",
    lunchHoursTitle: "런치 타임",
    lunchWeekday: "평일 10:30~16:00",
    lunchWeekend: "주말·공휴일 10:30~14:00",
    badges: {
      bestSeller: "인기",
      recommended: "추천",
      new: "신메뉴",
      takeout: "포장 가능",
      kobachi: "소반찬 포함",
    },
    teishoku: "정식",
    tanpin: "단품",
    empty: "해당 카테고리의 메뉴가 없습니다.",
    storeInfoBtn: "매장 정보 보기",
    phoneLabel: "03-3200-5900",
    phoneHours: "(접수시간 11:00~23:00)",
    backHome: "홈으로 돌아가기",
    loadMore: "더 보기",
    shownCount: (shown, total) => `${shown} / ${total} 개 표시 중`,
  },
};