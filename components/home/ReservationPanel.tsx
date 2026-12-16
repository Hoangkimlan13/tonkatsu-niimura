"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import type { Locale } from "@/app/i18n";
import { reservationData } from "@/app/data/reservation";
import DeliveryModal from "./DeliveryModal";
import styles from "./ReservationPanel.module.css";

interface ReservationPanelProps {
  locale: Locale;
}

const GNAVI_RESERVE_URL = "https://r.gnavi.co.jp/b178000/";

export default function ReservationPanel({ locale }: ReservationPanelProps) {
  const currentLocale: Locale =
    locale && locale in reservationData ? locale : "ja";
  const ui = reservationData[currentLocale] || reservationData.ja;

  const [heroSrc, setHeroSrc] = useState(ui.heroImage);
  const [reserveSrc, setReserveSrc] = useState(ui.reserveImage);
  const [deliverySrc, setDeliverySrc] = useState(ui.deliveryImage);
  const [isDeliveryModalOpen, setIsDeliveryModalOpen] = useState(false);

  const handleScrollToStore = (e: MouseEvent<HTMLAnchorElement>) => {
    const storeSection =
      document.getElementById("store") || document.getElementById("stores");

    if (storeSection) {
      e.preventDefault();
      storeSection.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", "#store");
    }
  };

  return (
    <>
      <section className={styles.reservationSection} id="reservation">
        {/* Ảnh nền không gian quán phía trên */}
        <div className={styles.topBgWrap} aria-hidden="true">
          <Image
            src={heroSrc}
            alt=""
            fill
            sizes="100vw"
            className={styles.topBgImg}
            onError={() => setHeroSrc("/images/stores/store-honten.jpg")}
          />
          <div className={styles.topBgScrim} />
        </div>

        {/* Nhánh hoa anh đào góc trên trái */}
        <div className={styles.sakuraCorner} aria-hidden="true">
          <svg viewBox="0 0 220 170" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M-8 10C28 28 60 44 96 54"
              stroke="#5b3427"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M42 32C56 14 72 9 84 11"
              stroke="#5b3427"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <g transform="translate(52 44) scale(1.12)">
              <path d="M0 0C-12 -18 -4 -34 4 -32C10 -30 10 -14 0 0Z" fill="#f9b6c4" />
              <path d="M0 0C16 -14 32 -8 30 2C28 10 12 8 0 0Z" fill="#f79fb2" />
              <path d="M0 0C18 8 22 26 12 28C4 30 -2 16 0 0Z" fill="#f9b6c4" />
              <path d="M0 0C-10 16 -26 20 -28 10C-30 2 -14 -2 0 0Z" fill="#f79fb2" />
              <path d="M0 0C-18 2 -28 -12 -20 -20C-14 -26 -2 -14 0 0Z" fill="#fbd2dc" />
              <circle cx="0" cy="0" r="4" fill="#e56b86" />
            </g>
            <g transform="translate(132 24) scale(0.86)">
              <path d="M0 0C-10 -15 -3 -28 4 -26C9 -24 8 -12 0 0Z" fill="#f9b6c4" />
              <path d="M0 0C13 -11 26 -6 24 2C22 8 10 6 0 0Z" fill="#f79fb2" />
              <path d="M0 0C15 6 18 21 10 23C3 24 -2 13 0 0Z" fill="#fbd2dc" />
              <path d="M0 0C-8 13 -21 16 -23 8C-24 1 -11 -2 0 0Z" fill="#f9b6c4" />
              <circle cx="0" cy="0" r="3.5" fill="#e56b86" />
            </g>
          </svg>
        </div>

        {/* Cánh hoa rơi nhẹ */}
        <span className={`${styles.petal} ${styles.petal1}`} aria-hidden="true" />
        <span className={`${styles.petal} ${styles.petal2}`} aria-hidden="true" />
        <span className={`${styles.petal} ${styles.petal3}`} aria-hidden="true" />

        <div className={styles.container}>
          {/* Header */}
          <div className={styles.header}>
            <div className={styles.eyebrowWrap}>
              <span className={styles.eyebrowLine} />
              <p className={styles.eyebrow}>{ui.eyebrow}</p>
              <span className={styles.eyebrowLine} />
            </div>
            <p className={styles.heroTagline}>{ui.heroTagline}</p>
            <h2 className={styles.title}>{ui.title}</h2>
            <p className={styles.subtitle}>{ui.subtitle}</p>
          </div>

          {/* 2 Thẻ dịch vụ chính: Đặt bàn & Mang về / Giao hàng */}
          <div className={styles.cardsGrid}>
            {/* Card 1: Đặt bàn -> mở Gurunavi */}
            <a
              href={GNAVI_RESERVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.serviceCard}
            >
              <div className={styles.cardMedia}>
                <Image
                  src={reserveSrc}
                  alt={ui.reserveTitle}
                  fill
                  sizes="(max-width: 768px) 50vw, 380px"
                  className={styles.cardImg}
                  onError={() => setReserveSrc("/images/menu/kurobuta-rosu.jpg")}
                />
                <div className={styles.cardArc} aria-hidden="true" />
                <span className={styles.floatBadge} aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                    <rect x="7" y="13" width="3" height="3" fill="#ffffff" stroke="none" />
                  </svg>
                </span>
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{ui.reserveTitle}</h3>
                <p className={styles.cardSub}>{ui.reserveSub}</p>
                <span className={styles.roundNextBtn} aria-hidden="true">
                  ›
                </span>
              </div>
            </a>

            {/* Card 2: Mang về & Giao hàng -> mở Modal chọn Uber Eats / 出前館 */}
            <button
              type="button"
              onClick={() => setIsDeliveryModalOpen(true)}
              className={styles.serviceCard}
              style={{ cursor: "pointer", font: "inherit", textAlign: "inherit" }}
            >
              <div className={styles.cardMedia}>
                <Image
                  src={deliverySrc}
                  alt={ui.deliveryTitle}
                  fill
                  sizes="(max-width: 768px) 50vw, 380px"
                  className={styles.cardImg}
                  onError={() => setDeliverySrc("/images/stores/store-honten.jpg")}
                />
                <div className={styles.cardArc} aria-hidden="true" />
                <span className={styles.floatBadge} aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                </span>
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{ui.deliveryTitle}</h3>
                <p className={styles.cardSub}>{ui.deliverySub}</p>
                <span className={styles.roundNextBtn} aria-hidden="true">
                  ›
                </span>
              </div>
            </button>
          </div>

          {/* Khối gọi điện thoại ngang */}
          <div className={styles.phoneCard}>
            <a
              href={`tel:${ui.phoneNo.replace(/[^0-9+]/g, "")}`}
              className={styles.phoneCircleIcon}
              aria-label={`${ui.phoneLabel} ${ui.phoneNo}`}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="#ffffff"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
              </svg>
            </a>

            <span className={styles.phoneDivider} aria-hidden="true" />

            <div className={styles.phoneDetails}>
              <span className={styles.phoneLabel}>{ui.phoneLabel}</span>
              <a
                href={`tel:${ui.phoneNo.replace(/[^0-9+]/g, "")}`}
                className={styles.phoneNumber}
              >
                {ui.phoneNo}
              </a>
              <span className={styles.phoneHours}>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <polyline points="12 7 12 12 15.5 14" />
                </svg>
                <span>{ui.phoneNote}</span>
              </span>
            </div>
          </div>

          {/* Nút cuộn mượt tới <section id="store"> */}
          <div className={styles.bottomCtaWrap}>
            <a
              href={`/${currentLocale}#store`}
              onClick={handleScrollToStore}
              className={styles.darkPillBtn}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
              </svg>
              <span>{ui.storesCta}</span>
              <span className={styles.darkPillArrow} aria-hidden="true">
                ›
              </span>
            </a>
          </div>
        </div>
      </section>

      <DeliveryModal
        isOpen={isDeliveryModalOpen}
        locale={currentLocale}
        onClose={() => setIsDeliveryModalOpen(false)}
      />
    </>
  );
}