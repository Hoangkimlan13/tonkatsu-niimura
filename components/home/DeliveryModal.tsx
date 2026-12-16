"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import type { Locale } from "@/app/i18n";
import styles from "./DeliveryModal.module.css";

interface DeliveryModalProps {
  isOpen: boolean;
  locale: Locale;
  onClose: () => void;
}

const UBER_EATS_URL =
  "https://www.ubereats.com/jp/store/%E3%81%A8%E3%82%93%E3%81%8B%E3%81%A4%E3%81%AB%E3%81%84%E3%82%80%E3%82%89%E6%9C%AC%E5%BA%97-tonkatsu-niimura-honten/ZbTMpqvuTa2ox_kYJZ9XKQ?srsltid=AY6E963gTW-PLhSROxa9jPxgTNQtahVM3NsYlcJIpKXVEYXaXXq8FqFv";
const DEMAE_CAN_URL = "https://demae-can.com/shop/menu/3050807";

const modalDictionary: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    uberTitle: string;
    uberSub: string;
    demaeTitle: string;
    demaeSub: string;
    guideTitle: string;
    guideSummary: string;
    steps: string[];
    guideLinkText: string;
    closeLabel: string;
  }
> = {
  ja: {
    eyebrow: "TAKEOUT & DELIVERY",
    title: "デリバリーサービスを選択",
    subtitle: "ご希望のプラットフォームから揚げたてのとんかつをご注文いただけます。",
    uberTitle: "Uber Eats で注文する",
    uberSub: "とんかつにいむら 本店 公式ストア",
    demaeTitle: "出前館 で注文する",
    demaeSub: "最短お届け・ポイント利用可能",
    guideTitle: "冷めてしまった時の美味しい温め直し方",
    guideSummary: "電子レンジよりもトースターで5〜7分がおすすめ",
    steps: [
      "できるだけお早めにお召し上がりください。",
      "冷めてしまった場合は、とんかつを軽くアルミホイルでふんわり巻きます。",
      "電子レンジは使わず、オーブントースターで5〜7分温めると衣がサクッと美味しく復活します。",
    ],
    guideLinkText: "詳しい温め方＆にいむら独自の【オーブン製法】を見る",
    closeLabel: "閉じる",
  },
  en: {
    eyebrow: "TAKEOUT & DELIVERY",
    title: "Choose Delivery Service",
    subtitle: "Order freshly fried Tonkatsu Niimura delivered straight to your door.",
    uberTitle: "Order on Uber Eats",
    uberSub: "Tonkatsu Niimura Honten Official Store",
    demaeTitle: "Order on Demae-can (出前館)",
    demaeSub: "Fast local delivery across Shinjuku",
    guideTitle: "How to Reheat Tonkatsu at Home",
    guideSummary: "Use a toaster oven for 5–7 mins instead of a microwave",
    steps: [
      "Enjoy your tonkatsu as soon as possible after delivery for peak crispiness.",
      "If it has cooled down, loosely wrap the tonkatsu in a sheet of aluminum foil.",
      "Heat in a toaster oven for 5–7 minutes (avoid microwaving) to restore the crisp panko crust.",
    ],
    guideLinkText: "View full reheating guide & our Oven-Baked Method",
    closeLabel: "Close",
  },
  vi: {
    eyebrow: "MANG VỀ & GIAO HÀNG",
    title: "Chọn Ứng Dụng Đặt Món",
    subtitle: "Thưởng thức Tonkatsu Niimura nóng giòn giao tận nhà qua đối tác giao hàng.",
    uberTitle: "Đặt qua Uber Eats",
    uberSub: "Cửa hàng chính thức Tonkatsu Niimura Honten",
    demaeTitle: "Đặt qua Demae-can (出前館)",
    demaeSub: "Giao nhanh khu vực Shinjuku",
    guideTitle: "Cách hâm nóng Tonkatsu chuẩn vị quán tại nhà",
    guideSummary: "Bọc giấy bạc và nướng toaster 5–7 phút (không dùng lò vi sóng)",
    steps: [
      "Nên thưởng thức ngay khi vừa nhận món để cảm nhận trọn vẹn độ giòn nóng.",
      "Nếu món bị nguội, hãy bọc nhẹ miếng tonkatsu bằng giấy bạc.",
      "Cho vào lò nướng (toaster) làm nóng trong 5–7 phút thay vì dùng lò vi sóng để lớp vỏ xù giòn rụm trở lại.",
    ],
    guideLinkText: "Xem hướng dẫn chi tiết & bí quyết【Chế Biến Bằng Lò Nướng】",
    closeLabel: "Đóng",
  },
  zh: {
    eyebrow: "TAKEOUT & DELIVERY",
    title: "选择外卖配送平台",
    subtitle: "选择您常用的配送服务，在家轻松享用新鲜现炸的猪排美味。",
    uberTitle: "通过 Uber Eats 订餐",
    uberSub: "Tonkatsu Niimura 本店官方店铺",
    demaeTitle: "通过 出前館 (Demae-can) 订餐",
    demaeSub: "新宿地区快速配送",
    guideTitle: "变凉后的美味复热方法",
    guideSummary: "用锡纸轻包，放入烤箱加热 5～7 分钟（优于微波炉）",
    steps: [
      "送达后请尽早享用，以品尝最佳酥脆口感。",
      "若猪排变凉，请用铝箔纸轻轻包裹猪排。",
      "避免使用微波炉，放入小烤箱（Toaster）加热 5～7 分钟即可恢复现炸般的酥脆美味。",
    ],
    guideLinkText: "查看完整复热指南与新村独创【烤箱制法】",
    closeLabel: "关闭",
  },
  ko: {
    eyebrow: "TAKEOUT & DELIVERY",
    title: "배달 플랫폼 선택",
    subtitle: "원하시는 배달 앱을 통해 갓 튀겨낸 돈카츠를 집에서 편하게 즐겨보세요.",
    uberTitle: "Uber Eats로 주문하기",
    uberSub: "돈카츠 니이무라 본점 공식 스토어",
    demaeTitle: "데마에칸(出前館)으로 주문하기",
    demaeSub: "신주쿠 지역 빠른 배달",
    guideTitle: "식었을 때 맛있게 다시 데우는 법",
    guideSummary: "전자레인지 대신 토스터로 5~7분 데워주세요",
    steps: [
      "배달 직후 가급적 빨리 드시면 가장 바삭하게 즐기실 수 있습니다.",
      "돈카츠가 식었다면 알루미늄 포일로 가볍게 감싸주세요.",
      "전자레인지보다 오븐 토스터에서 5~7분간 데우면 갓 튀긴 듯 바삭하고 맛있게 드실 수 있습니다.",
    ],
    guideLinkText: "자세한 홈 다이닝 가이드 & 니이무라【오븐 제법】보기",
    closeLabel: "닫기",
  },
};

export default function DeliveryModal({
  isOpen,
  locale,
  onClose,
}: DeliveryModalProps) {
  const [mounted, setMounted] = useState(false);
  const [showSteps, setShowSteps] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setShowSteps(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!mounted || !isOpen) return null;

  const currentLocale: Locale =
    locale && locale in modalDictionary ? locale : "ja";

  const ui = modalDictionary[currentLocale] ?? modalDictionary.ja;

  const modalContent = (
    <div
      className={styles.backdrop}
      onClick={onClose}
      role="presentation"
    >
      <section
        className={styles.modalSheet}
        role="dialog"
        aria-modal="true"
        aria-labelledby="delivery-modal-title"
        aria-describedby="delivery-modal-description"
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.iosGrabber} aria-hidden="true">
          <span />
        </div>

        <button
          type="button"
          className={styles.closeBtn}
          onClick={onClose}
          aria-label={ui.closeLabel}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        <header className={styles.modalHeader}>
          <div className={styles.headerMark}>
            <span className={styles.headerMarkLine} />
            <span className={styles.eyebrowPill}>{ui.eyebrow}</span>
            <span className={styles.headerMarkLine} />
          </div>

          <h2 id="delivery-modal-title" className={styles.modalTitle}>
            {ui.title}
          </h2>

          <p
            id="delivery-modal-description"
            className={styles.modalSub}
          >
            {ui.subtitle}
          </p>
        </header>

        <div className={styles.sectionLabel}>
          <span className={styles.sectionLabelText}>
            {currentLocale === "ja"
              ? "ORDER ONLINE"
              : currentLocale === "vi"
                ? "ĐẶT MÓN TRỰC TUYẾN"
                : currentLocale === "zh"
                  ? "在线订餐"
                  : currentLocale === "ko"
                    ? "온라인 주문"
                    : "ORDER ONLINE"}
          </span>
          <span className={styles.sectionLabelLine} />
        </div>

        <div className={styles.platformList}>
          <a
            href={UBER_EATS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.platformRow} ${styles.uberRow}`}
          >
            <div className={styles.appIconUber} aria-hidden="true">
              <span>Uber</span>
              <strong>Eats</strong>
            </div>

            <div className={styles.platformInfo}>
              <span className={styles.platformName}>
                {ui.uberTitle}
              </span>
              <span className={styles.platformDesc}>
                {ui.uberSub}
              </span>
            </div>

            <span className={styles.platformAction}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </span>
          </a>

          <a
            href={DEMAE_CAN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.platformRow} ${styles.demaeRow}`}
          >
            <div className={styles.appIconDemae} aria-hidden="true">
              <span>出前館</span>
            </div>

            <div className={styles.platformInfo}>
              <span className={styles.platformName}>
                {ui.demaeTitle}
              </span>
              <span className={styles.platformDesc}>
                {ui.demaeSub}
              </span>
            </div>

            <span className={styles.platformAction}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </span>
          </a>
        </div>

        <div className={styles.guideSection}>
          <div className={styles.guideSectionTop}>
            <span className={styles.guideEyebrow}>
              NIIMURA HOME DINING
            </span>
            <span className={styles.guideAccent} />
          </div>

          <div className={styles.iosGroupCard}>
            <button
              type="button"
              className={styles.guideToggle}
              onClick={() => setShowSteps((previous) => !previous)}
              aria-expanded={showSteps}
            >
              <span className={styles.guideBadgeIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M12 3c-1.5 2.2-4 4.5-4 8a4 4 0 0 0 8 0c0-1.2-.5-2.4-1.3-3.5" />
                  <path d="M12 21a6 6 0 0 0 6-6c0-1.2-.4-2.3-1.1-3.3" />
                  <path d="M10 14c-.5 1.8.3 3.5 2 4" />
                </svg>
              </span>

              <span className={styles.guideHeading}>
                <strong>{ui.guideTitle}</strong>
                <span>{ui.guideSummary}</span>
              </span>

              <span
                className={`${styles.toggleArrow} ${
                  showSteps ? styles.toggleArrowOpen : ""
                }`}
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </span>
            </button>

            <div
              className={`${styles.stepsPanel} ${
                showSteps ? styles.stepsPanelOpen : ""
              }`}
              aria-hidden={!showSteps}
            >
              <ol className={styles.stepList}>
                {ui.steps.map((step, index) => (
                  <li key={index}>
                    <span className={styles.stepNum}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className={styles.stepText}>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <Link
              href="/delivery"
              className={styles.guidePageLink}
              onClick={onClose}
            >
              <span>{ui.guideLinkText}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>

        <footer className={styles.modalFooter}>
          <span className={styles.footerBrand}>とんかつ にいむら</span>
          <span className={styles.footerDot} />
          <span className={styles.footerCaption}>
            FRESHLY PREPARED, JUST FOR YOU
          </span>
        </footer>
      </section>
    </div>
  );

  return createPortal(modalContent, document.body);
}