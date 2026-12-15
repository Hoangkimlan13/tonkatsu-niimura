"use client";

import { useState } from "react";
import Image from "next/image";
import ScrollAnimate from "@/components/common/ScrollAnimate";
import StoreDetailModal from "./StoreDetailModal";
import type { Locale } from "@/app/i18n";
import type { Store } from "@/app/data/stores";
import styles from "./StoreStrip.module.css";

const storeUiDictionary = {
  ja: {
    eyebrow: "STORES",
    title: "店舗案内",
    subTitle: "伝統を受け継ぐ、新宿の3つの空間",
    hours: "営業時間",
    lunch: "ランチ",
    access: "アクセス",
    googleMaps: "Google Maps",
    viewDetail: "店舗詳細",
    badge: "新宿エリア",
  },
  en: {
    eyebrow: "STORES",
    title: "Our Locations",
    subTitle: "Three unique culinary spaces in Shinjuku",
    hours: "Hours",
    lunch: "Lunch Time",
    access: "Access",
    googleMaps: "Google Maps",
    viewDetail: "Details",
    badge: "Shinjuku",
  },
  vi: {
    eyebrow: "HỆ THỐNG",
    title: "Không Gian Cửa Hàng",
    subTitle: "Ba điểm đến tinh hoa lưu giữ hương vị truyền thống tại Shinjuku",
    hours: "Giờ mở cửa",
    lunch: "Giờ ăn trưa",
    access: "Chỉ dẫn",
    googleMaps: "Google Maps",
    viewDetail: "Chi tiết",
    badge: "Shinjuku",
  },
  zh: {
    eyebrow: "STORES",
    title: "店铺案内",
    subTitle: "传承传统，新宿的三处独特空间",
    hours: "营业时间",
    lunch: "午餐时间",
    access: "交通方式",
    googleMaps: "Google Maps",
    viewDetail: "详情",
    badge: "新宿",
  },
  ko: {
    eyebrow: "STORES",
    title: "매장 안내",
    subTitle: "전통을 이어가는 신주쿠의 세 가지 공간",
    hours: "영업시간",
    lunch: "런치타임",
    access: "오시는 길",
    googleMaps: "Google 지도",
    viewDetail: "상세 보기",
    badge: "신주쿠",
  },
};

function StoreThumb({
  imageName,
  alt,
  sizes,
}: {
  imageName: string;
  alt: string;
  sizes: string;
}) {
  const normalizedName = imageName.replace(/^\/?images\/stores\//, "").replace(/^store\//, "");
  const baseNoExt = normalizedName.replace(/\.(jpg|jpeg|png|webp)$/i, "");

  const candidates = [
    `/images/stores/${normalizedName}`,
    `/images/stores/${baseNoExt}.webp`,
    `/images/stores/${baseNoExt}.jpg`,
    `/images/stores/${baseNoExt}.png`,
    `/images/hero/hero1-desktop.jpg`,
  ];

  const [srcIndex, setSrcIndex] = useState(0);
  const currentSrc = candidates[srcIndex] || candidates[candidates.length - 1];

  return (
    <Image
      src={currentSrc}
      alt={alt}
      fill
      sizes={sizes}
      className={styles.storeImage}
      onError={() => {
        setSrcIndex((prev) => (prev + 1 < candidates.length ? prev + 1 : prev));
      }}
    />
  );
}

interface StoreStripProps {
  data: Store[];
  locale: Locale;
}

export default function StoreStrip({ data, locale }: StoreStripProps) {
  const currentLocale = locale || "ja";
  const ui = storeUiDictionary[currentLocale] || storeUiDictionary.ja;
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);

  return (
    <>
      <section className={styles.storeStripSection} id="stores">
        <div className={styles.container}>
          <ScrollAnimate>
            <div className={styles.sectionHeading}>
              <div className={styles.eyebrowRow}>
                <span className={styles.ruleLine} aria-hidden="true" />
                <p className={styles.eyebrow}>{ui.eyebrow}</p>
                <span className={styles.ruleLine} aria-hidden="true" />
              </div>
              <h2 className={styles.mainTitle}>{ui.title}</h2>
              <p className={styles.subTitle}>{ui.subTitle}</p>
            </div>
          </ScrollAnimate>

          <div className={styles.storeList}>
            {data.slice(0, 3).map((store, idx) => {
              const currentName = store.name[currentLocale] || store.name["ja"];
              const currentHours = store.hours[currentLocale] || store.hours["ja"];
              const currentLunch = store.lunch[currentLocale] || store.lunch["ja"];
              const currentAccess = store.access[currentLocale] || store.access["ja"];
              const cleanTel = store.tel.replace(/[^0-9+]/g, "");

              return (
                <ScrollAnimate key={store.id}>
                  <article className={styles.storeCard}>
                    <div
                      className={styles.imageBox}
                      onClick={() => setSelectedStore(store)}
                      style={{ cursor: "pointer" }}
                    >
                      <span className={styles.storeBadge}>
                        0{idx + 1} · {ui.badge}
                      </span>
                      <StoreThumb
                        imageName={store.image}
                        alt={currentName}
                        sizes="(max-width: 768px) 100vw, 240px"
                      />
                    </div>

                    <div className={styles.infoBox}>
                      <div className={styles.topRow}>
                        <h3 className={styles.storeName}>{currentName}</h3>
                        <a href={`tel:${cleanTel}`} className={styles.storeTel}>
                          TEL: {store.tel}
                        </a>
                      </div>

                      <p className={styles.storeAddress}>
                        <span className={styles.pinIcon} aria-hidden="true">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                          </svg>
                        </span>
                        <span>{store.address}</span>
                      </p>

                      <div className={styles.metaGrid}>
                        <div className={styles.metaItem}>
                          <span className={styles.metaLabel}>{ui.hours}</span>
                          <span className={styles.metaValue}>{currentHours}</span>
                        </div>
                        <div className={styles.metaItem}>
                          <span className={styles.metaLabel}>{ui.lunch}</span>
                          <span className={styles.metaValue}>{currentLunch}</span>
                        </div>
                        <div className={styles.metaItem}>
                          <span className={styles.metaLabel}>{ui.access}</span>
                          <span className={styles.metaValue}>{currentAccess}</span>
                        </div>
                      </div>
                    </div>

                    <div className={styles.actionBox}>
                      <button
                        type="button"
                        onClick={() => setSelectedStore(store)}
                        className={styles.detailButton}
                        style={{ cursor: "pointer" }}
                      >
                        <span>{ui.viewDetail}</span>
                        <span className={styles.chev} aria-hidden="true">
                          &gt;
                        </span>
                      </button>

                      <a
                        href={store.mapsLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.mapLink}
                      >
                        <span>{ui.googleMaps}</span>
                        <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                          <path
                            d="M1 13L13 1M13 1H4M13 1V10"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </a>
                    </div>
                  </article>
                </ScrollAnimate>
              );
            })}
          </div>
        </div>
      </section>

      <StoreDetailModal
        store={selectedStore}
        locale={currentLocale}
        onClose={() => setSelectedStore(null)}
      />
    </>
  );
}