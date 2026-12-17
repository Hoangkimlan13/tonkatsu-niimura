"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { Locale } from "@/app/i18n";
import type { Store } from "@/app/data/stores";
import styles from "./StoreDetailModal.module.css";

const modalDictionary: Record<
  Locale,
  {
    badge: string;
    address: string;
    tel: string;
    callNow: string;
    hours: string;
    lunch: string;
    access: string;
    mapTitle: string;
    openGoogleMaps: string;
    reserveBtn: string;
    closeLabel: string;
  }
> = {
  ja: {
    badge: "SHINJUKU · 店舗詳細",
    address: "所在地",
    tel: "電話番号",
    callNow: "電話する",
    hours: "営業時間",
    lunch: "ランチ",
    access: "アクセス",
    mapTitle: "アクセスマップ",
    openGoogleMaps: "Google Maps",
    reserveBtn: "この店舗を予約する",
    closeLabel: "閉じる",
  },
  en: {
    badge: "SHINJUKU · STORE DETAILS",
    address: "Address",
    tel: "Phone",
    callNow: "Call",
    hours: "Opening Hours",
    lunch: "Lunch",
    access: "Access",
    mapTitle: "Location Map",
    openGoogleMaps: "Google Maps",
    reserveBtn: "Reserve at This Store",
    closeLabel: "Close",
  },
  vi: {
    badge: "SHINJUKU · CHI TIẾT CỬA HÀNG",
    address: "Địa chỉ",
    tel: "Điện thoại",
    callNow: "Gọi ngay",
    hours: "Giờ mở cửa",
    lunch: "Giờ trưa",
    access: "Chỉ dẫn đường đi",
    mapTitle: "Bản đồ vị trí",
    openGoogleMaps: "Google Maps",
    reserveBtn: "Đặt bàn tại chi nhánh này",
    closeLabel: "Đóng",
  },
  zh: {
    badge: "SHINJUKU · 店铺详情",
    address: "店铺地址",
    tel: "联系电话",
    callNow: "拨打电话",
    hours: "营业时间",
    lunch: "午餐时间",
    access: "交通方式",
    mapTitle: "地图位置",
    openGoogleMaps: "Google Maps",
    reserveBtn: "预约此门店",
    closeLabel: "关闭",
  },
  ko: {
    badge: "SHINJUKU · 매장 상세 정보",
    address: "주소",
    tel: "전화번호",
    callNow: "전화하기",
    hours: "영업시간",
    lunch: "런치타임",
    access: "오시는 길",
    mapTitle: "위치 지도",
    openGoogleMaps: "Google 지도",
    reserveBtn: "이 매장 예약하기",
    closeLabel: "닫기",
  },
};

interface StoreDetailModalProps {
  store: Store | null;
  locale: Locale;
  onClose: () => void;
}

export default function StoreDetailModal({
  store,
  locale,
  onClose,
}: StoreDetailModalProps) {
  const currentLocale = locale || "ja";
  const t = modalDictionary[currentLocale] || modalDictionary.ja;
  const [srcIndex, setSrcIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setSrcIndex(0);
  }, [store?.id]);

  useEffect(() => {
    if (!store) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [store, onClose]);

  if (!store || !mounted) return null;

  const currentName = store.name[currentLocale] || store.name.ja;
  const subNameJa = currentLocale !== "ja" ? store.name.ja : "";
  const currentHours = store.hours[currentLocale] || store.hours.ja;
  const currentLunch = store.lunch[currentLocale] || store.lunch.ja;
  const currentAccess = store.access[currentLocale] || store.access.ja;
  const cleanTel = store.tel.replace(/[^0-9+]/g, "");

  const reservationHref =
  typeof store.reservationUrl === "string"
    ? store.reservationUrl
    : store.reservationUrl[currentLocale] ?? store.reservationUrl.ja;

  const normalizedName = store.image
    .replace(/^\/?images\/stores\//, "")
    .replace(/^store\//, "");
  const baseNoExt = normalizedName.replace(/\.(jpg|jpeg|png|webp)$/i, "");

  const imageCandidates = [
    `/images/stores/${normalizedName}`,
    `/images/stores/${baseNoExt}.webp`,
    `/images/stores/${baseNoExt}.jpg`,
    `/images/stores/${baseNoExt}.png`,
    `/images/hero/hero1-desktop.jpg`,
  ];
  const activeImageSrc =
    imageCandidates[srcIndex] || imageCandidates[imageCandidates.length - 1];

  const mapQuery = `${store.name.ja || currentName} ${store.address}`;
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    mapQuery
  )}&t=&z=16&ie=UTF8&iwloc=A&output=embed`;

  const modalContent = (
    <div
      className={styles.backdrop}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="store-modal-title"
    >
      <div className={styles.sheetCard} onClick={(e) => e.stopPropagation()}>
        {/* Thanh kéo iOS Sheet */}
        <div className={styles.grabberBar} aria-hidden="true">
          <span className={styles.grabberPill} />
        </div>

        {/* Nút đóng kính mờ kiểu iOS */}
        <button
          type="button"
          className={styles.closeBtn}
          onClick={onClose}
          aria-label={t.closeLabel}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
          >
            <path
              d="M18 6L6 18M6 6l12 12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Nội dung cuộn mượt */}
        <div className={styles.scrollBody}>
          {/* Ảnh Hero Cửa Hàng */}
          <div className={styles.heroBanner}>
            <Image
              src={activeImageSrc}
              alt={currentName}
              fill
              sizes="(max-width: 768px) 100vw, 720px"
              className={styles.heroImage}
              onError={() => {
                setSrcIndex((prev) =>
                  prev + 1 < imageCandidates.length ? prev + 1 : prev
                );
              }}
            />
            <div className={styles.heroScrim} />
            <div className={styles.heroOverlayText}>
              <span className={styles.modalBadge}>{t.badge}</span>
              <h2 id="store-modal-title" className={styles.modalTitle}>
                {currentName}
              </h2>
              {subNameJa && <p className={styles.modalSubName}>{subNameJa}</p>}
            </div>
          </div>

          <div className={styles.contentSection}>
            {/* Cụm thẻ thông tin kiểu iOS Bento / Apple Maps */}
            <div className={styles.bentoGroup}>
              {/* Thẻ Địa chỉ */}
              <div className={styles.bentoCard}>
                <div className={styles.bentoIcon} aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                  </svg>
                </div>
                <div className={styles.bentoBody}>
                  <span className={styles.bentoLabel}>{t.address}</span>
                  <p className={styles.bentoValue}>{store.address}</p>
                </div>
              </div>

              {/* Thẻ Điện thoại có nút gọi nhanh */}
              <div className={styles.bentoCard}>
                <div className={styles.bentoIcon} aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.07 21 3 13.93 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
                  </svg>
                </div>
                <div className={styles.bentoBody}>
                  <span className={styles.bentoLabel}>{t.tel}</span>
                  <p className={styles.bentoValueStrong}>{store.tel}</p>
                </div>
                <a href={`tel:${cleanTel}`} className={styles.quickCallPill}>
                  {t.callNow}
                </a>
              </div>

              {/* Thẻ Giờ mở cửa + Lunch chia 2 cột gọn */}
              <div className={styles.bentoSplit}>
                <div className={styles.bentoCard}>
                  <div className={styles.bentoBody}>
                    <span className={styles.bentoLabel}>{t.hours}</span>
                    <p className={styles.bentoValue}>{currentHours}</p>
                  </div>
                </div>

                <div className={styles.bentoCard}>
                  <div className={styles.bentoBody}>
                    <span className={styles.bentoLabel}>{t.lunch}</span>
                    <p className={styles.bentoValue}>{currentLunch}</p>
                  </div>
                </div>
              </div>

              {/* Thẻ Di chuyển từ ga */}
              <div className={styles.bentoCard}>
                <div className={styles.bentoIcon} aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2c-4 0-8 .5-8 4v9.5C4 17.43 5.57 19 7.5 19L6 20.5v.5h2l2-2h4l2 2h2v-.5L16.5 19c1.93 0 3.5-1.57 3.5-3.5V6c0-3.5-4-4-8-4zM7.5 17c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm3.5-6H6V6h5v5zm5.5 6c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-6h-5V6h5v5z" />
                  </svg>
                </div>
                <div className={styles.bentoBody}>
                  <span className={styles.bentoLabel}>{t.access}</span>
                  <p className={styles.bentoValue}>{currentAccess}</p>
                </div>
              </div>
            </div>

            {/* Bản đồ Google Maps iframe */}
            <div className={styles.mapSection}>
              <div className={styles.mapHeader}>
                <span className={styles.mapHeading}>{t.mapTitle}</span>
                <a
                  href={store.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.externalMapLink}
                >
                  <span>{t.openGoogleMaps}</span>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M1 13L13 1M13 1H4M13 1V10"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>

              <div className={styles.iframeFrame}>
                <iframe
                  src={mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`${currentName} Google Map`}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Thanh Dock Action cố định dưới đáy kiểu iOS */}
        <div className={styles.stickyDock}>
          <a
            href={store.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.dockSecondaryBtn}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
            </svg>
            <span>{t.openGoogleMaps}</span>
          </a>

          <a
            href={reservationHref}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.dockPrimaryBtn}
            onClick={onClose}
          >
            <span>{t.reserveBtn}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}