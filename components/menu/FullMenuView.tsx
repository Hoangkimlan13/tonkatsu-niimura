"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { localizePath, type Locale } from "@/app/i18n";
import {
  FULL_MENU_CATEGORIES,
  FULL_MENU_ITEMS,
  FULL_MENU_UI,
  type MenuCategoryId,
  type FullMenuItem,
} from "@/app/data/fullmenu/index";
import styles from "./FullMenuView.module.css";

interface FullMenuViewProps {
  locale: Locale;
}

type ActiveTab = "all" | MenuCategoryId;

/** Số món hiển thị ban đầu & mỗi lần bấm "Xem thêm" trong tab すべて */
const ALL_TAB_PAGE_SIZE = 8;

/* =========================================================
   PIG DECORATIONS — mặt lợn đáng yêu trang trí
========================================================= */

type PigMood = "happy" | "wink" | "chef";

function CutePig({ mood = "happy", className }: { mood?: PigMood; className?: string }) {
  return (
    <svg
      viewBox="0 0 100 96"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Tai */}
      <ellipse cx="24" cy="26" rx="11" ry="14" transform="rotate(-28 24 26)" fill="#f6c4b8" stroke="#4a2c20" strokeWidth="2.4" />
      <ellipse cx="76" cy="26" rx="11" ry="14" transform="rotate(28 76 26)" fill="#f6c4b8" stroke="#4a2c20" strokeWidth="2.4" />

      {/* Mũ đầu bếp cho mood chef */}
      {mood === "chef" && (
        <g>
          <rect x="35" y="13" width="30" height="9" rx="3" fill="#fffdf9" stroke="#4a2c20" strokeWidth="2.2" />
          <path
            d="M32 14 C26 5, 40 0, 50 5 C60 0, 74 5, 68 14 Z"
            fill="#fffdf9"
            stroke="#4a2c20"
            strokeWidth="2.2"
          />
        </g>
      )}

      {/* Mặt */}
      <ellipse cx="50" cy="54" rx="34" ry="30" fill="#fbd4ca" stroke="#4a2c20" strokeWidth="2.6" />

      {/* Má hồng */}
      <ellipse cx="26" cy="58" rx="6.5" ry="4" fill="#ff9aa2" opacity="0.65" />
      <ellipse cx="74" cy="58" rx="6.5" ry="4" fill="#ff9aa2" opacity="0.65" />

      {/* Mắt theo mood */}
      {mood === "wink" ? (
        <>
          <circle cx="36" cy="48" r="4.4" fill="#2d1a12" />
          <circle cx="34.6" cy="46.4" r="1.5" fill="#ffffff" />
          <path d="M58 48 Q64 44 70 48" fill="none" stroke="#3b2319" strokeWidth="2.6" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="36" cy="48" r="4.4" fill="#2d1a12" />
          <circle cx="34.6" cy="46.4" r="1.5" fill="#ffffff" />
          <circle cx="64" cy="48" r="4.4" fill="#2d1a12" />
          <circle cx="62.6" cy="46.4" r="1.5" fill="#ffffff" />
        </>
      )}

      {/* Mũi */}
      <ellipse cx="50" cy="58" rx="10" ry="7.2" fill="#f3a99b" stroke="#4a2c20" strokeWidth="2.2" />
      <circle cx="46.5" cy="58" r="1.8" fill="#5e3426" />
      <circle cx="53.5" cy="58" r="1.8" fill="#5e3426" />

      {/* Miệng */}
      <path
        d="M43 68 Q50 75 57 68"
        fill="none"
        stroke="#4a2c20"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function FullMenuView({ locale }: FullMenuViewProps) {
  const currentLocale: Locale = FULL_MENU_UI[locale] ? locale : "ja";
  const ui = FULL_MENU_UI[currentLocale];

  const [activeTab, setActiveTab] = useState<ActiveTab>("all");
  const [allVisibleCount, setAllVisibleCount] = useState(ALL_TAB_PAGE_SIZE);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const sortedCategories = useMemo(
    () => [...FULL_MENU_CATEGORIES].sort((a, b) => a.order - b.order),
    []
  );

  const getItemsForCategory = (catId: MenuCategoryId): FullMenuItem[] => {
    if (catId === "recommended") {
      return FULL_MENU_ITEMS.filter(
        (item) => item.isFeatured || item.badges?.includes("recommended")
      ).sort((a, b) => a.order - b.order);
    }
    return FULL_MENU_ITEMS.filter((item) => item.category === catId).sort(
      (a, b) => a.order - b.order
    );
  };

  const allItemsFlat = useMemo(() => {
    const list: { catId: MenuCategoryId; item: FullMenuItem }[] = [];
    sortedCategories.forEach((cat) => {
      if (cat.id === "recommended") return;
      getItemsForCategory(cat.id).forEach((item) => {
        list.push({ catId: cat.id, item });
      });
    });
    return list;
  }, [sortedCategories]);

  const visibleAllItems = allItemsFlat.slice(0, allVisibleCount);
  const hasMoreAll = allVisibleCount < allItemsFlat.length;

  const visibleCategories =
    activeTab === "all"
      ? []
      : sortedCategories.filter((c) => c.id === activeTab);

  const handleImageError = (key: string) => {
    setBrokenImages((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  };

  const renderMenuCard = (item: FullMenuItem, keyPrefix: string, index: number) => {
    const uniqueKey = `${keyPrefix}-${item.id}`;
    const name = item.name[currentLocale] || item.name.ja;
    const desc = item.description?.[currentLocale] || item.description?.ja;
    const subGroup = item.subGroup?.[currentLocale] || item.subGroup?.ja;
    const showImage = Boolean(item.image) && !brokenImages[uniqueKey];

    const primaryBadge = item.badges?.[0];
    const extraBadges = item.badges?.slice(1) ?? [];

    return (
      <article key={uniqueKey} className={styles.itemCard}>
        <div className={styles.itemImageWrap}>
          {showImage && item.image ? (
            <Image
              src={item.image}
              alt={name}
              fill
              sizes="(max-width: 768px) 136px, 168px"
              className={styles.itemImage}
              onError={() => handleImageError(uniqueKey)}
            />
          ) : (
            <div className={styles.itemImageFallback}>
              <span>{name.slice(0, 2)}</span>
            </div>
          )}

          {primaryBadge && (
            <span
              className={`${styles.cornerBadge} ${
                primaryBadge === "bestSeller" || primaryBadge === "recommended"
                  ? styles.cornerBadgeGold
                  : styles.cornerBadgeDark
              }`}
            >
              {primaryBadge === "bestSeller" && index === 0 ? (
                <>
                  <small>{ui.badges.bestSeller}</small>
                  <strong>No.1</strong>
                </>
              ) : (
                <span>{ui.badges[primaryBadge]}</span>
              )}
            </span>
          )}
        </div>

        <div className={styles.itemBody}>
          <div className={styles.itemHeaderRow}>
            <div>
              {subGroup && <span className={styles.itemSubGroup}>{subGroup}</span>}
              <h3 className={styles.itemName}>{name}</h3>
            </div>
            {item.meta && <span className={styles.itemMeta}>{item.meta}</span>}
          </div>

          {desc && <p className={styles.itemDesc}>{desc}</p>}

          <div className={styles.itemFooterRow}>
            <div className={styles.metaGroup}>
              {item.prices?.teishoku && (
                <span className={styles.priceText}>
                  {ui.teishoku} <strong>{item.prices.teishoku}</strong>
                </span>
              )}
              {item.prices?.tanpin && (
                <span className={styles.priceText}>
                  {ui.tanpin} <strong>{item.prices.tanpin}</strong>
                </span>
              )}
              {item.prices?.single && (
                <strong className={styles.priceText}>{item.prices.single}</strong>
              )}

              {extraBadges.map((b) => (
                <span key={b} className={styles.miniTag}>
                  {ui.badges[b]}
                </span>
              ))}
            </div>

            <span className={styles.arrowCircle} aria-hidden="true">
              →
            </span>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className={styles.page}>
      {/* LỚP TRANG TRÍ LỢN BAY LƠ LỬNG */}
      <div className={styles.pigDecorLayer} aria-hidden="true">
        <CutePig mood="happy" className={`${styles.pig} ${styles.pig1}`} />
        <CutePig mood="wink" className={`${styles.pig} ${styles.pig2}`} />
        <CutePig mood="chef" className={`${styles.pig} ${styles.pig3}`} />
        <CutePig mood="happy" className={`${styles.pig} ${styles.pig4}`} />
      </div>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <span className={styles.eyebrow}>{ui.eyebrow}</span>
          <h1 className={styles.title}>{ui.title}</h1>
          <p className={styles.subtitle}>{ui.subtitle}</p>

          {/* Cụm lợn trang trí dưới tiêu đề */}
          <div className={styles.heroPigs} aria-hidden="true">
            <CutePig mood="happy" className={styles.heroPig} />
            <CutePig mood="wink" className={styles.heroPig} />
            <CutePig mood="chef" className={styles.heroPig} />
          </div>
        </div>
      </section>

      <div className={styles.container}>
        {/* THÔNG BÁO 定食 & LUNCH */}
        <div className={styles.infoBannerGrid}>
          <div className={styles.infoCard}>
            <div className={styles.infoCardIcon} aria-hidden="true">
              <CutePig mood="happy" className={styles.infoPig} />
            </div>
            <div>
              <span className={styles.infoBadge}>{ui.teishokuNoteTitle}</span>
              <p className={styles.infoText}>{ui.teishokuNoteDesc}</p>
            </div>
          </div>

          <div className={styles.infoCard}>
            <div className={styles.infoCardIcon} aria-hidden="true">
              <CutePig mood="chef" className={styles.infoPig} />
            </div>
            <div>
              <span className={styles.infoBadge}>{ui.lunchHoursTitle}</span>
              <p className={styles.infoText}>
                {ui.lunchWeekday}
                <br />
                {ui.lunchWeekend}
              </p>
            </div>
          </div>
        </div>

        
        {/* TABS */}
        <div className={styles.tabsScroll} role="tablist" aria-label="Menu categories">
        <button
            type="button"
            role="tab"
            aria-selected={activeTab === "all"}
            className={`${styles.tabBtn} ${
            activeTab === "all" ? styles.tabBtnActive : ""
            }`}
            onClick={() => {
            console.log("CLICK CATEGORY: all");
            setActiveTab("all");
            setAllVisibleCount(ALL_TAB_PAGE_SIZE);
            }}
        >
            {ui.all}
        </button>

        {sortedCategories.map((cat) => (
            <button
            type="button"
            role="tab"
            key={cat.id}
            aria-selected={activeTab === cat.id}
            className={`${styles.tabBtn} ${
                activeTab === cat.id ? styles.tabBtnActive : ""
            }`}
            onClick={() => {
            console.log("CLICK CATEGORY:", cat.id);
            setActiveTab(cat.id);
            }}
            >
            {cat.label[currentLocale] || cat.label.ja}
            </button>
        ))}
        </div>


        {/* TAB すべて — HẠN CHẾ MÓN & BẤM LOAD THÊM */}
        {activeTab === "all" ? (
          <>
            <div className={styles.allHeader}>
              <span className={styles.allCount}>
                {visibleAllItems.length} / {allItemsFlat.length}
              </span>
            </div>

            <div className={styles.itemsGrid}>
              {visibleAllItems.map(({ catId, item }, idx) =>
                renderMenuCard(item, `all-${catId}`, idx)
              )}
            </div>

            {hasMoreAll && (
              <div className={styles.loadMoreWrap}>
                <button
                  type="button"
                  className={styles.loadMoreBtn}
                  onClick={() =>
                    setAllVisibleCount((prev) => prev + ALL_TAB_PAGE_SIZE)
                  }
                >
                  <CutePig mood="happy" className={styles.loadMorePig} />
                  <span>
                    + {ui.all} ({Math.min(ALL_TAB_PAGE_SIZE, allItemsFlat.length - allVisibleCount)})
                  </span>
                </button>
              </div>
            )}
          </>
        ) : (
          /* TAB DANH MỤC CỤ THỂ */
          <div className={styles.categoriesWrap}>
            {visibleCategories.map((cat) => {
              const items = getItemsForCategory(cat.id);
              if (items.length === 0) {
                return (
                    <section key={cat.id} className={styles.categorySection}>
                    <header className={styles.categoryHeader}>
                        <h2 className={styles.categoryTitle}>
                        {cat.label[currentLocale] || cat.label.ja}
                        </h2>
                    </header>
                    <p>このカテゴリーには現在メニューがありません。</p>
                    </section>
                );
                }

              return (
                <section key={cat.id} className={styles.categorySection}>
                  <header className={styles.categoryHeader}>
                    <div className={styles.categoryTitleWrap}>
                      <CutePig mood="wink" className={styles.categoryPig} />
                      <div>
                        <h2 className={styles.categoryTitle}>
                          {cat.label[currentLocale] || cat.label.ja}
                        </h2>
                        {cat.subLabel && (
                          <p className={styles.categorySub}>
                            {cat.subLabel[currentLocale] || cat.subLabel.ja}
                          </p>
                        )}
                      </div>
                    </div>
                    {cat.note && (
                      <span className={styles.categoryNote}>
                        {cat.note[currentLocale] || cat.note.ja}
                      </span>
                    )}
                  </header>

                  <div className={styles.itemsGrid}>
                    {items.map((item, idx) =>
                      renderMenuCard(item, `cat-${cat.id}`, idx)
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        )}

        {/* NÚT VỀ TRANG CHỦ */}
        <div className={styles.bottomActions}>
          <Link href={localizePath("/", currentLocale)} className={styles.backBtn}>
            ← {ui.backHome}
          </Link>
        </div>
      </div>
    </div>
  );
}