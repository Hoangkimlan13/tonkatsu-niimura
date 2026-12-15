"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Hero.module.css";
import { localizePath, type Locale } from "@/app/i18n";

interface HeroSlide {
  mobileSrc: string;
  desktopSrc: string;
  alt: string;
}

const HERO_IMAGES: HeroSlide[] = [
  {
    mobileSrc: "/images/hero/hero1-mobile.webp",
    desktopSrc: "/images/hero/hero1-desktop.webp",
    alt: "Tonkatsu Niimura — Crispy Panko Tonkatsu with Rich Sauce",
  },
];

const HERO_COPY: Record<
  string,
  {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitleLine1: string;
    subtitleLine2: string;
    cta: string;
    rightKicker: string;
    rightTitle: string;
    rightDesc: string;
    rightNote: string;
    rightLink: string;
    imageLabel: string;
  }
> = {
  ja: {
    eyebrow: "新宿の老舗とんかつ",
    titleLine1: "とんかつ",
    titleLine2: "にいむら",
    subtitleLine1: "受け継がれる伝統、",
    subtitleLine2: "変わらぬおいしさ。",
    cta: "お品書きを見る",
    rightKicker: "新宿 · 1961年創業",
    rightTitle: "職人が揚げる、至福の一枚",
    rightDesc:
      "厳選した豚肉と生パン粉。職人の技で、外はサクッと、中はジューシーに。心を込めた一皿をお届けします。",
    rightNote: "ロースかつ · ヒレかつ · 季節のお料理",
    rightLink: "ご予約はこちら",
    imageLabel: "伝統の味",
  },
  en: {
    eyebrow: "AUTHENTIC JAPANESE TONKATSU",
    titleLine1: "Tonkatsu",
    titleLine2: "Niimura",
    subtitleLine1: "A tradition of taste.",
    subtitleLine2: "A legacy of excellence.",
    cta: "Explore Our Menu",
    rightKicker: "SHINJUKU · EST. 1961",
    rightTitle: "Crafted to Golden Perfection",
    rightDesc:
      "Carefully selected pork, fresh panko and the craft of our chefs. Perfectly crisp on the outside, tender and juicy within.",
    rightNote: "Pork Loin · Tenderloin · Seasonal Dishes",
    rightLink: "Reserve a Table",
    imageLabel: "The Art of Tonkatsu",
  },
  vi: {
    eyebrow: "TINH HOA TONKATSU NHẬT BẢN",
    titleLine1: "Tonkatsu",
    titleLine2: "Niimura",
    subtitleLine1: "Gìn giữ tinh hoa Nhật Bản,",
    subtitleLine2: "trọn vẹn vị ngon truyền thống.",
    cta: "Khám phá thực đơn",
    rightKicker: "SHINJUKU · TỪ NĂM 1961",
    rightTitle: "Tuyệt tác vàng giòn từ bàn tay đầu bếp",
    rightDesc:
      "Thịt heo tuyển chọn, bột panko tươi và kỹ thuật chế biến của đầu bếp. Giòn rụm bên ngoài, mềm ngọt mọng nước bên trong.",
    rightNote: "Thăn lưng · Thăn nội · Món theo mùa",
    rightLink: "Đặt bàn ngay",
    imageLabel: "Nghệ thuật Tonkatsu",
  },

    zh: {
    eyebrow: "新宿老字号日式炸猪排",
    titleLine1: "炸猪排",
    titleLine2: "新村",
    subtitleLine1: "传承经典日式风味，",
    subtitleLine2: "始终如一的美味。",
    cta: "查看菜单",
    rightKicker: "新宿 · 创立于1961年",
    rightTitle: "匠心现炸，成就极致美味",
    rightDesc:
      "严选优质猪肉，搭配新鲜面包糠，由经验丰富的厨师精心烹制。外皮金黄酥脆，内里鲜嫩多汁，为您呈现用心制作的美味。",
    rightNote: "猪里脊炸猪排 · 猪柳炸猪排 · 时令料理",
    rightLink: "立即预约",
    imageLabel: "传统日式风味",
  },

  ko: {
    eyebrow: "신주쿠의 정통 돈카츠 전문점",
    titleLine1: "돈카츠",
    titleLine2: "니이무라",
    subtitleLine1: "전통을 이어가는 정성,",
    subtitleLine2: "변함없이 깊은 맛.",
    cta: "메뉴 보기",
    rightKicker: "신주쿠 · 1961년 창업",
    rightTitle: "장인의 손길로 완성한 최고의 돈카츠",
    rightDesc:
      "엄선한 돼지고기와 신선한 생빵가루, 숙련된 장인의 기술로 완성합니다. 겉은 바삭하게, 속은 부드럽고 촉촉하게. 정성을 담은 한 접시를 선사합니다.",
    rightNote: "등심 돈카츠 · 안심 돈카츠 · 계절 요리",
    rightLink: "예약하기",
    imageLabel: "전통의 맛",
  },
  
};

const SUPPORTED_LOCALES = Object.keys(HERO_COPY) as Locale[];

interface HeroProps {
  locale?: Locale;
}

export default function Hero({ locale }: HeroProps) {
  const pathname = usePathname();
  const [isMobile, setIsMobile] = useState(true);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const isSwiping = useRef(false);

  const pathLocale = pathname?.split("/").filter(Boolean)[0] as Locale | undefined;
  const activeLocale: Locale =
    pathLocale && SUPPORTED_LOCALES.includes(pathLocale)
      ? pathLocale
      : locale && SUPPORTED_LOCALES.includes(locale)
        ? locale
        : "ja";

  const copy = HERO_COPY[activeLocale] || HERO_COPY.ja;
  const currentSlide = HERO_IMAGES[0];
  const activeSrc = isMobile ? currentSlide.mobileSrc : currentSlide.desktopSrc;

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const syncViewport = () => setIsMobile(mq.matches);
    syncViewport();
    mq.addEventListener("change", syncViewport);
    return () => mq.removeEventListener("change", syncViewport);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchEndX.current = touchStartX.current;
    isSwiping.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
    if (Math.abs(touchEndX.current - touchStartX.current) > 15) {
      isSwiping.current = true;
    }
  };

  const handleTouchEnd = () => {
    isSwiping.current = false;
  };

  return (
    <>
      <div className={styles.heroWrapper}>
        <section
          className={styles.heroSection}
          id="home"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* BACKGROUND HERO IMAGE */}
          <div
            className={styles.sliderContainer}
            onClick={() => {
              if (!isSwiping.current) {
                setIsLightboxOpen(true);
              }
            }}
          >
            <div className={`${styles.slide} ${styles.slideActive}`}>
              <Image
                src={activeSrc}
                alt={currentSlide.alt}
                fill
                priority
                sizes="100vw"
                className={styles.slideImage}
              />
            </div>
            <div className={styles.sliderOverlay} />
          </div>

          {/* FOREGROUND LAYOUT */}
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <div className={`${styles.eyebrowGroup} ${styles.reveal1}`}>
                <span className={styles.eyebrowText}>{copy.eyebrow}</span>
                <span className={styles.eyebrowRule} aria-hidden="true" />
              </div>

              <h1 className={`${styles.heroTitle} ${styles.reveal2}`}>
                <span className={styles.titleLine}>{copy.titleLine1}</span>
                <span className={styles.titleLine}>{copy.titleLine2}</span>
              </h1>

              <p className={`${styles.heroSubtitle} ${styles.reveal3}`}>
                <span className={styles.subtitleLine}>{copy.subtitleLine1}</span>
                <span className={styles.subtitleLine}>{copy.subtitleLine2}</span>
              </p>

              <div className={`${styles.ctaWrap} ${styles.reveal4}`}>
                <a href="#menu" className={styles.ctaButton}>
                  <span>{copy.cta}</span>
                  <span className={styles.ctaArrow} aria-hidden="true">
                    →
                  </span>
                </a>
              </div>
            </div>

            {/* RIGHT SPOTLIGHT (DESKTOP & TABLET — ĐẶT GÓC PHẢI DƯỚI ĐỂ KHÔNG CHE MÓN ĂN) */}
            <aside className={`${styles.rightSpotlight} ${styles.reveal4}`} aria-label={copy.imageLabel}>
              <span className={styles.rightKicker}>{copy.rightKicker}</span>
              <h2 className={styles.rightTitle}>{copy.rightTitle}</h2>
              <p className={styles.rightDesc}>{copy.rightDesc}</p>
              <div className={styles.rightDivider} />
              <div className={styles.rightMetaRow}>
                <span className={styles.rightNote}>{copy.rightNote}</span>
                <Link href={localizePath("/reservation", activeLocale)} className={styles.rightLink}>
                  {copy.rightLink} →
                </Link>
              </div>
            </aside>
          </div>

          {/* ACTIVE DOT AT BOTTOM */}
          <div className={`${styles.mobileDots} ${styles.reveal4}`} aria-hidden="true">
            <span className={`${styles.mobileDot} ${styles.mobileDotActive}`} />
          </div>

          {/* VỆT SÓNG GỢN MÀU VÀNG Ở ĐÁY HERO */}
          <div className={styles.goldenWave} aria-hidden="true">
            <svg
              viewBox="0 0 1440 84"
              preserveAspectRatio="none"
              className={styles.goldenWaveSvg}
            >
              <defs>
                <linearGradient id="heroGoldRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#b8872c" />
                  <stop offset="35%" stopColor="#e8c26b" />
                  <stop offset="68%" stopColor="#d4a443" />
                  <stop offset="100%" stopColor="#f3d88c" />
                </linearGradient>
              </defs>

              {/* Vệt sóng vàng mảnh gợn phía trên */}
              <path
                d="M0,34 C240,74 480,6 760,42 C1040,78 1260,18 1440,36 L1440,84 L0,84 Z"
                fill="url(#heroGoldRibbon)"
                opacity="0.34"
              />

              {/* Viền sóng vàng sắc nét */}
              <path
                d="M0,48 C260,12 520,76 820,38 C1100,4 1290,56 1440,42"
                fill="none"
                stroke="url(#heroGoldRibbon)"
                strokeWidth="2.4"
              />

              {/* Lớp sóng nền chuyển tiếp sang nền kem bên dưới */}
              <path
                d="M0,56 C270,24 530,82 830,48 C1110,18 1295,64 1440,52 L1440,84 L0,84 Z"
                fill="#fcfbf9"
              />
            </svg>
          </div>
        </section>
      </div>

      {/* LUXURY LIGHTBOX MODE */}
      {isLightboxOpen && (
        <div className={styles.lightboxOverlay} onClick={() => setIsLightboxOpen(false)}>
          <button
            type="button"
            className={styles.closeLightbox}
            onClick={(e) => {
              e.stopPropagation();
              setIsLightboxOpen(false);
            }}
            aria-label="Close lightbox"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className={styles.lightboxImageContainer} onClick={(e) => e.stopPropagation()}>
            <Image
              src={activeSrc}
              alt={currentSlide.alt}
              fill
              sizes="92vw"
              className={styles.lightboxMainImage}
            />
          </div>

          <div className={styles.lightboxCounter}>
            <span className={styles.lightboxCurrent}>01</span>
            <span className={styles.lightboxDivider}>/</span>
            <span className={styles.lightboxTotal}>01</span>
          </div>
        </div>
      )}
    </>
  );
}