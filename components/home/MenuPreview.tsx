"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./MenuPreview.module.css";
import { localizePath, type Locale } from "@/app/i18n";
import {
  badgeLabels,
  type MenuBadge,
  type MenuPreviewItem,
} from "@/app/data/menu";
import MenuItemModal from "./MenuItemModal"; // ← import modal

const menuUiDictionary = {
  ja: {
    eyebrow: "にいむらのおすすめ",
    title: "おすすめメニュー",
    subtitle: "長年愛される、にいむら自慢の味をお楽しみください。",
    teishoku: "定食",
    tanpin: "単品",
    viewAll: "すべてのメニューを見る",
    number: "おすすめ",
    rank: "人気メニュー",
    previous: "前のメニュー",
    next: "次のメニュー",
    explore: "メニューを見る",
    badges: badgeLabels,
  },
  en: {
    eyebrow: "A TASTE OF NIIMURA",
    title: "Our Special Menu",
    subtitle: "Discover the signature flavors loved by generations.",
    teishoku: "Set meal",
    tanpin: "À la carte",
    viewAll: "Explore Our Full Menu",
    number: "RECOMMENDED",
    rank: "NIIMURA FAVORITE",
    previous: "Previous menu",
    next: "Next menu",
    explore: "Explore menu",
    badges: badgeLabels,
  },
  vi: {
    eyebrow: "HƯƠNG VỊ NIIMURA",
    title: "Món ăn đặc sắc",
    subtitle: "Khám phá những hương vị làm nên dấu ấn của Niimura.",
    teishoku: "Set cơm",
    tanpin: "Món lẻ",
    viewAll: "Khám phá toàn bộ thực đơn",
    number: "ĐỀ XUẤT",
    rank: "MÓN YÊU THÍCH",
    previous: "Món trước",
    next: "Món tiếp theo",
    explore: "Khám phá món ăn",
    badges: badgeLabels,
  },
  zh: {
    eyebrow: "新村的美味精选",
    title: "人气推荐",
    subtitle: "品尝深受喜爱的经典风味，感受新村的用心。",
    teishoku: "套餐",
    tanpin: "单点",
    viewAll: "查看完整菜单",
    number: "推荐",
    rank: "人气菜单",
    previous: "上一个菜单",
    next: "下一个菜单",
    explore: "查看菜单",
    badges: badgeLabels,
  },
  ko: {
    eyebrow: "니이무라의 특별한 맛",
    title: "추천 메뉴",
    subtitle: "오랫동안 사랑받아 온 니이무라의 대표 메뉴를 만나보세요.",
    teishoku: "정식",
    tanpin: "단품",
    viewAll: "전체 메뉴 보기",
    number: "추천 메뉴",
    rank: "인기 메뉴",
    previous: "이전 메뉴",
    next: "다음 메뉴",
    explore: "메뉴 보기",
    badges: badgeLabels,
  },
};

interface MenuPreviewProps {
  data: MenuPreviewItem[];
  locale: Locale;
}

function ArrowIcon({ direction = "right" }: { direction?: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={direction === "left" ? styles.arrowLeft : undefined}
    >
      <path
        d="M4.5 12h14M12.5 5.5 19 12l-6.5 6.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const BADGE_PRIORITY: MenuBadge[] = [
  "top1",
  "bestSeller",
  "recommended",
  "new",
  "kobachi",
  "takeout",
];

function getMainBadge(item: MenuPreviewItem): MenuBadge | null {
  if (!item.badges || item.badges.length === 0) return null;
  for (const b of BADGE_PRIORITY) {
    if (item.badges.includes(b)) return b;
  }
  return item.badges[0] ?? null;
}

export default function MenuPreview({ data, locale }: MenuPreviewProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [modalItem, setModalItem] = useState<MenuPreviewItem | null>(null);

  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);

  const currentLocale = locale || "ja";
  const ui = menuUiDictionary[currentLocale] || menuUiDictionary.ja;

  const items = useMemo(
    () => data.filter((item) => item.isFeatured !== false),
    [data]
  );

  if (items.length === 0) return null;

  const safeIndex = selectedIndex % items.length;

  const goTo = (index: number) => {
    setSelectedIndex((index + items.length) % items.length);
  };

  const handleCardClick = (index: number) => {
    if (index === safeIndex) {
      // Bấm thẻ đang active → mở modal chi tiết
      setModalItem(items[index]);
    } else {
      // Bấm thẻ bên cạnh → chuyển sang thẻ đó
      goTo(index);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY, time: Date.now() };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - touchStartRef.current.x;
    const deltaY = touch.clientY - touchStartRef.current.y;
    const duration = Date.now() - touchStartRef.current.time;
    touchStartRef.current = null;

    if (Math.abs(deltaX) < 45 || Math.abs(deltaX) < Math.abs(deltaY) * 1.2) return;
    if (duration > 800) return;

    if (deltaX < 0) goTo(safeIndex + 1);
    if (deltaX > 0) goTo(safeIndex - 1);
  };

  const handleTouchCancel = () => {
    touchStartRef.current = null;
  };

  const getName = (item: MenuPreviewItem) =>
    item.name?.[currentLocale] || item.name?.ja || "";

  const getDescription = (item: MenuPreviewItem) =>
    item.description?.[currentLocale] || item.description?.ja || "";

  return (
    <>
      <section className={styles.menuSection} id="menu">
        <div className={styles.decorTop} aria-hidden="true">
          <span className={styles.decorFlower}>✿</span>
          <span className={styles.decorPetal}>✿</span>
        </div>

        <div className={styles.menuInner}>
          <header className={styles.sectionHeader}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              {ui.eyebrow}
              <span className={styles.eyebrowLine} />
            </span>

            <h2 className={styles.sectionTitle}>{ui.title}</h2>

            <p className={styles.sectionSubtitle}>{ui.subtitle}</p>

            <span className={styles.headerOrnament} aria-hidden="true">
              ✧
            </span>
          </header>

          <div className={styles.carousel}>
            <div
              className={styles.carouselStage}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={handleTouchCancel}
            >
              {items.map((item, index) => {
                const offset =
                  index === safeIndex
                    ? 0
                    : index === (safeIndex - 1 + items.length) % items.length
                      ? -1
                      : index === (safeIndex + 1) % items.length
                        ? 1
                        : index < safeIndex
                          ? -2
                          : 2;

                const isActive = index === safeIndex;
                const description = getDescription(item);
                const mainBadge = getMainBadge(item);
                const badgeText = mainBadge
                  ? ui.badges[mainBadge]?.[currentLocale] ||
                    ui.badges[mainBadge]?.ja ||
                    ""
                  : "";
                const isLongBadge = badgeText.length >= 9;

                return (
                  <button
                    type="button"
                    key={item.id}
                    className={`${styles.menuCard} ${
                      isActive ? styles.menuCardActive : styles.menuCardSide
                    }`}
                    style={{ "--offset": offset } as React.CSSProperties}
                    onClick={() => handleCardClick(index)}
                    aria-label={`${getName(item)}${
                      isActive ? "" : ` - ${ui.explore}`
                    }`}
                    aria-pressed={isActive}
                    tabIndex={Math.abs(offset) > 1 ? -1 : 0}
                  >
                    <div className={styles.cardImage}>
                      <Image
                        src={`/images/osusume/${item.image}`}
                        alt={getName(item)}
                        fill
                        priority={isActive}
                        sizes="(max-width: 700px) 76vw, 560px"
                        className={styles.dishImage}
                      />

                      <span className={styles.imageOverlay} />

                      {isActive && mainBadge && (
                        <span
                          className={`${styles.rankBadge} ${
                            isLongBadge ? styles.rankBadgeCompact : ""
                          }`}
                        >
                          <span className={styles.rankCrown}>♛</span>
                          <span className={styles.rankSmall}>{ui.rank}</span>
                          <strong>{badgeText}</strong>
                        </span>
                      )}

                      <span className={styles.imageCounter}>
                        {String(index + 1).padStart(2, "0")}
                        <span> / {String(items.length).padStart(2, "0")}</span>
                      </span>
                    </div>

                    <div className={styles.cardInfo}>
                      <div className={styles.cardText}>
                        <span className={styles.cardEyebrow}>
                          {ui.number} · {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className={styles.cardTitle}>{getName(item)}</h3>

                        {description && (
                          <p className={styles.cardDescription}>{description}</p>
                        )}
                      </div>

                      <span className={styles.cardArrow}>
                        <ArrowIcon />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  className={`${styles.carouselArrow} ${styles.carouselArrowPrev}`}
                  onClick={() => goTo(safeIndex - 1)}
                  aria-label={ui.previous}
                >
                  <ArrowIcon direction="left" />
                </button>

                <button
                  type="button"
                  className={`${styles.carouselArrow} ${styles.carouselArrowNext}`}
                  onClick={() => goTo(safeIndex + 1)}
                  aria-label={ui.next}
                >
                  <ArrowIcon />
                </button>
              </>
            )}
          </div>

          {items.length > 1 && (
            <div className={styles.carouselControls}>
              <div className={styles.dots} aria-label="Menu selection">
                {items.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`${styles.dot} ${
                      index === safeIndex ? styles.dotActive : ""
                    }`}
                    onClick={() => goTo(index)}
                    aria-label={`${index + 1} / ${items.length}`}
                    aria-current={index === safeIndex ? "true" : undefined}
                  />
                ))}
              </div>

              <span className={styles.slideCount}>
                <strong>{String(safeIndex + 1).padStart(2, "0")}</strong>
                <span> / {String(items.length).padStart(2, "0")}</span>
              </span>
            </div>
          )}

          <div className={styles.bottomArea}>
            <span className={styles.bottomCaption}>
              MADE WITH CARE. SERVED WITH PRIDE.
            </span>

            <Link
              href={localizePath("/menu", currentLocale)}
              className={styles.viewAllButton}
            >
              <span>{ui.viewAll}</span>
              <span className={styles.viewAllArrow}>
                <ArrowIcon />
              </span>
            </Link>
          </div>
        </div>

        <div className={styles.decorBottom} aria-hidden="true">
          <span>✿</span>
        </div>
      </section>

      {/* ===== MODAL CHI TIẾT MÓN ===== */}
      <MenuItemModal
        isOpen={Boolean(modalItem)}
        item={modalItem}
        locale={currentLocale}
        onClose={() => setModalItem(null)}
      />
    </>
  );
}