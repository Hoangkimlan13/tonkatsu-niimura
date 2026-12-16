import type { Locale } from "../i18n";

export interface ReservationDictionary {
  eyebrow: string;
  heroTagline: string;
  title: string;
  subtitle: string;
  reserveTitle: string;
  reserveSub: string;
  deliveryTitle: string;
  deliverySub: string;
  phoneLabel: string;
  phoneNo: string;
  phoneNote: string;
  storesCta: string;
  reserveImage: string;
  deliveryImage: string;
  heroImage: string;
}

export const reservationData: Record<Locale, ReservationDictionary> = {
  ja: {
    eyebrow: "Reservation & Order",
    heroTagline: "Enjoy Tonkatsu with ease, anytime, anywhere.",
    title: "ご予約・ご注文",
    subtitle:
      "お席のご予約、お持ち帰り・デリバリーのご注文、お電話での対応も承っております。",
    reserveTitle: "ご予約",
    reserveSub: "Reserve a Table",
    deliveryTitle: "お持ち帰り・デリバリー",
    deliverySub: "Takeout / Delivery",
    phoneLabel: "お電話でのご予約・お問い合わせ",
    phoneNo: "03-3200-5900",
    phoneNote: "受付時間 11:00～23:00",
    storesCta: "店舗情報・アクセスはこちら",
    reserveImage: "/images/reservation/reserve.jpg",
    deliveryImage: "/images/reservation/delivery.jpg",
    heroImage: "/images/reservation/hero.jpg",
  },
  en: {
    eyebrow: "Reservation & Order",
    heroTagline: "Enjoy Tonkatsu with ease, anytime, anywhere.",
    title: "Reservation & Order",
    subtitle:
      "Book your table, order take-out/delivery, or contact us directly via phone.",
    reserveTitle: "Reserve a Table",
    reserveSub: "Table Booking",
    deliveryTitle: "Takeout & Delivery",
    deliverySub: "Order to Go",
    phoneLabel: "Call to Reserve & Inquire",
    phoneNo: "03-3200-5900",
    phoneNote: "Hours 11:00 - 23:00",
    storesCta: "Store Info & Access",
    reserveImage: "/images/reservation/reserve.jpg",
    deliveryImage: "/images/reservation/delivery.jpg",
    heroImage: "/images/reservation/hero.jpg",
  },
  vi: {
    eyebrow: "Reservation & Order",
    heroTagline: "Enjoy Tonkatsu with ease, anytime, anywhere.",
    title: "Đặt Bàn & Đặt Món",
    subtitle:
      "Hỗ trợ đặt bàn dùng bữa, đặt món mang về/giao tận nơi hoặc liên hệ qua hotline.",
    reserveTitle: "Đặt Bàn",
    reserveSub: "Reserve a Table",
    deliveryTitle: "Mang Về & Giao Hàng",
    deliverySub: "Takeout / Delivery",
    phoneLabel: "Đặt bàn & Hỗ trợ qua hotline",
    phoneNo: "03-3200-5900",
    phoneNote: "Giờ nhận cuộc gọi 11:00 - 23:00",
    storesCta: "Thông tin chi nhánh & Chỉ đường",
    reserveImage: "/images/reservation/reserve.jpg",
    deliveryImage: "/images/reservation/delivery.jpg",
    heroImage: "/images/reservation/hero.jpg",
  },
  zh: {
    eyebrow: "Reservation & Order",
    heroTagline: "Enjoy Tonkatsu with ease, anytime, anywhere.",
    title: "预约与点餐",
    subtitle:
      "我们提供店内席位预订、外卖配送服务，同时也支持电话预订与咨询。",
    reserveTitle: "预约席位",
    reserveSub: "Reserve a Table",
    deliveryTitle: "外带与配送",
    deliverySub: "Takeout / Delivery",
    phoneLabel: "电话预订与咨询",
    phoneNo: "03-3200-5900",
    phoneNote: "营业时间 11:00～23:00",
    storesCta: "门店信息与交通指南",
    reserveImage: "/images/reservation/reserve.jpg",
    deliveryImage: "/images/reservation/delivery.jpg",
    heroImage: "/images/reservation/hero.jpg",
  },
  ko: {
    eyebrow: "Reservation & Order",
    heroTagline: "Enjoy Tonkatsu with ease, anytime, anywhere.",
    title: "예약 및 주문",
    subtitle:
      "매장 테이블 예약, 포장 및 배달 주문, 전화 안내 서비스도 함께 제공하고 있습니다.",
    reserveTitle: "좌석 예약",
    reserveSub: "Reserve a Table",
    deliveryTitle: "포장 및 배달",
    deliverySub: "Takeout / Delivery",
    phoneLabel: "전화 예약 및 문의",
    phoneNo: "03-3200-5900",
    phoneNote: "접수 시간 11:00~23:00",
    storesCta: "매장 안내 및 오시는 길",
    reserveImage: "/images/reservation/reserve.jpg",
    deliveryImage: "/images/reservation/delivery.jpg",
    heroImage: "/images/reservation/hero.jpg",
  },
};