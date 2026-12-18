"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { Locale } from "@/app/i18n";
import {
  allergenLabels,
  type AllergenKey,
  type MenuBadge,
  type MenuPreviewItem,
} from "@/app/data/menu";
import styles from "./MenuItemModal.module.css";

interface MenuItemModalProps {
  isOpen: boolean;
  item: MenuPreviewItem | null;
  locale: Locale;
  onClose: () => void;
}

const modalDictionary = {
  ja: {
    close: "閉じる",
    eyebrow: "NIIMURA · MENU COLLECTION",
    allergyTitle: "アレルギーに関するご案内",
    allergyAsk:
      "食物アレルギーをお持ちのお客様は、ご注文前にスタッフまでお申し付けください。",
    detailLabel: "お料理について",
    zoomHint: "タップで拡大",
    zoomIn: "拡大",
    zoomOut: "縮小",
    resetZoom: "リセット",
    badges: {
      bestSeller: "売れ筋",
      recommended: "おすすめ",
      new: "新登場",
      top1: "人気 No.1",
      takeout: "テイクアウト可",
      kobachi: "小鉢付",
    },
  },
  en: {
    close: "Close",
    eyebrow: "NIIMURA · MENU COLLECTION",
    allergyTitle: "Food Allergy Information",
    allergyAsk:
      "Please inform our staff of any food allergies before placing your order.",
    detailLabel: "ABOUT THIS DISH",
    zoomHint: "Tap to zoom",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    resetZoom: "Reset",
    badges: {
      bestSeller: "Best Seller",
      recommended: "Recommended",
      new: "New Arrival",
      top1: "No. 1",
      takeout: "Takeout",
      kobachi: "Side Dish Included",
    },
  },
  vi: {
    close: "Đóng",
    eyebrow: "NIIMURA · BỘ SƯU TẬP MÓN ĂN",
    allergyTitle: "Thông tin dị ứng thực phẩm",
    allergyAsk:
      "Nếu bạn có dị ứng thực phẩm, vui lòng thông báo với nhân viên trước khi gọi món.",
    detailLabel: "GIỚI THIỆU MÓN ĂN",
    zoomHint: "Bấm để phóng to",
    zoomIn: "Phóng to",
    zoomOut: "Thu nhỏ",
    resetZoom: "Đặt lại",
    badges: {
      bestSeller: "Bán chạy",
      recommended: "Đề xuất",
      new: "Món mới",
      top1: "Số 1",
      takeout: "Có thể mang về",
      kobachi: "Kèm món phụ",
    },
  },
  zh: {
    close: "关闭",
    eyebrow: "NIIMURA · 精选菜单",
    allergyTitle: "食物过敏提示",
    allergyAsk: "如您有食物过敏，请在点餐前告知工作人员。",
    detailLabel: "菜品介绍",
    zoomHint: "点击放大",
    zoomIn: "放大",
    zoomOut: "缩小",
    resetZoom: "重置",
    badges: {
      bestSeller: "热销",
      recommended: "推荐",
      new: "新品上市",
      top1: "人气第1名",
      takeout: "可外带",
      kobachi: "附小菜",
    },
  },
  ko: {
    close: "닫기",
    eyebrow: "NIIMURA · 메뉴 컬렉션",
    allergyTitle: "식품 알레르기 안내",
    allergyAsk:
      "식품 알레르기가 있으신 고객님은 주문 전에 직원에게 알려주시기 바랍니다.",
    detailLabel: "메뉴 소개",
    zoomHint: "탭하여 확대",
    zoomIn: "확대",
    zoomOut: "축소",
    resetZoom: "초기화",
    badges: {
      bestSeller: "인기 메뉴",
      recommended: "추천",
      new: "신메뉴",
      top1: "인기 1위",
      takeout: "포장 가능",
      kobachi: "곁들임 반찬 포함",
    },
  },
} satisfies Record<
  Locale,
  {
    close: string;
    eyebrow: string;
    allergyTitle: string;
    allergyAsk: string;
    detailLabel: string;
    zoomHint: string;
    zoomIn: string;
    zoomOut: string;
    resetZoom: string;
    badges: Record<MenuBadge, string>;
  }
>;

const badgeClassNames: Record<MenuBadge, string> = {
  bestSeller: styles.badge_bestSeller,
  recommended: styles.badge_recommended,
  new: styles.badge_new,
  top1: styles.badge_top1,
  takeout: styles.badge_takeout,
  kobachi: styles.badge_kobachi,
};

function ChefPigBadge({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M20 22C16 22 14 18.5 15.5 15C16.8 12 20.5 11 23.5 12.5C25.5 8.5 38.5 8.5 40.5 12.5C43.5 11 47.2 12 48.5 15C50 18.5 48 22 44 22H20Z"
        fill="#fffdf8"
        stroke="#6d4c3b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect
        x="21"
        y="21"
        width="22"
        height="5.5"
        rx="2"
        fill="#f7efe0"
        stroke="#6d4c3b"
        strokeWidth="1.8"
      />
      <path
        d="M17 31L12 23C11.3 21.8 13.5 20.6 14.8 22L22 27.5"
        fill="#f4c5ba"
        stroke="#6d4c3b"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M47 31L52 23C52.7 21.8 50.5 20.6 49.2 22L42 27.5"
        fill="#f4c5ba"
        stroke="#6d4c3b"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <ellipse
        cx="32"
        cy="40"
        rx="18"
        ry="15"
        fill="#f7d0c7"
        stroke="#6d4c3b"
        strokeWidth="2"
      />
      <ellipse cx="20.5" cy="43" rx="3.4" ry="2.1" fill="#eb9c98" opacity="0.7" />
      <ellipse cx="43.5" cy="43" rx="3.4" ry="2.1" fill="#eb9c98" opacity="0.7" />
      <circle cx="25" cy="37.5" r="2.1" fill="#241b15" />
      <circle cx="39" cy="37.5" r="2.1" fill="#241b15" />
      <ellipse
        cx="32"
        cy="43"
        rx="6.8"
        ry="4.8"
        fill="#ea9d9a"
        stroke="#6d4c3b"
        strokeWidth="1.6"
      />
      <circle cx="29.8" cy="43" r="1.2" fill="#5e3e33" />
      <circle cx="34.2" cy="43" r="1.2" fill="#5e3e33" />
      <path
        d="M28.5 50.2C30.5 52.2 33.5 52.2 35.5 50.2"
        stroke="#5e3e33"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 3.5;

export default function MenuItemModal({
  isOpen,
  item,
  locale,
  onClose,
}: MenuItemModalProps) {
  const [mounted, setMounted] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  }>({ active: false, startX: 0, startY: 0, originX: 0, originY: 0 });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setLightboxOpen(false);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [item?.id]);

  useEffect(() => {
    if (!item || !mounted) return;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (lightboxOpen) {
          setLightboxOpen(false);
          setZoom(1);
          setPan({ x: 0, y: 0 });
        } else {
          onClose();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, mounted, lightboxOpen, onClose]);

  if (!isOpen || !item || !mounted) return null;

  const currentLocale = locale || "ja";
  const ui = modalDictionary[currentLocale] || modalDictionary.ja;

  const name = item.name?.[currentLocale] || item.name?.ja || "";
  const description =
    item.description?.[currentLocale] || item.description?.ja || "";
  const note = item.note?.[currentLocale] || item.note?.ja || "";
  const allergenNote =
    item.allergenNote?.[currentLocale] || item.allergenNote?.ja || "";
  const allergens = item.allergens ?? [];

  const updateZoom = (next: number) => {
    const clamped = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number(next.toFixed(2))));
    setZoom(clamped);
    if (clamped === 1) {
      setPan({ x: 0, y: 0 });
    }
  };

  const handleWheelZoom = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.35 : -0.35;
    updateZoom(zoom + delta);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      originX: pan.x,
      originY: pan.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || zoom <= 1) return;
    setPan({
      x: dragRef.current.originX + (e.clientX - dragRef.current.startX),
      y: dragRef.current.originY + (e.clientY - dragRef.current.startY),
    });
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return createPortal(
    <>
      <div className={styles.backdrop} onClick={onClose} role="presentation">
        <section
          className={styles.modal}
          role="dialog"
          aria-modal="true"
          aria-label={name}
          onClick={(event) => event.stopPropagation()}
        >
          {/* Hình lợn trang trí nền */}
          <div className={styles.bgPigLayer} aria-hidden="true">
            <ChefPigBadge className={`${styles.bgPig} ${styles.bgPigTopLeft}`} />
            <ChefPigBadge className={`${styles.bgPig} ${styles.bgPigMidRight}`} />
            <ChefPigBadge className={`${styles.bgPig} ${styles.bgPigBottomRight}`} />
          </div>

          {/* Ảnh món ăn (bấm để mở lightbox zoom) */}
          <div
            className={styles.visual}
            onClick={() => setLightboxOpen(true)}
            role="button"
            tabIndex={0}
            aria-label={`${name} - ${ui.zoomHint}`}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setLightboxOpen(true);
              }
            }}
          >
            <Image
              src={`/images/osusume/${item.image}`}
              alt={name}
              fill
              sizes="(max-width: 760px) 100vw, 460px"
              className={styles.image}
              priority
            />

            <div className={styles.imageOverlay} />

            <div
              className={styles.visualTop}
              onClick={(e) => e.stopPropagation()}
            >
              <span className={styles.eyebrow}>{ui.eyebrow}</span>

              <button
                type="button"
                className={styles.closeButton}
                onClick={onClose}
                aria-label={ui.close}
              >
                <span />
                <span />
              </button>
            </div>

            <div className={styles.imageBottom}>
              <ChefPigBadge className={styles.visualPig} />
              <span className={styles.imageCaption}>TONKATSU NIIMURA</span>
              <span className={styles.zoomPill}>{ui.zoomHint}</span>
            </div>
          </div>

          {/* Nội dung */}
          <div className={styles.content}>
            <div className={styles.contentInner}>
              {item.badges && item.badges.length > 0 && (
                <div className={styles.badges}>
                  {item.badges.map((badge) => (
                    <span
                      key={badge}
                      className={`${styles.badge} ${badgeClassNames[badge]}`}
                    >
                      {ui.badges[badge]}
                    </span>
                  ))}
                </div>
              )}

              <div className={styles.titleArea}>
                <span className={styles.detailLabel}>{ui.detailLabel}</span>
                <h2 className={styles.title}>{name}</h2>
                <span className={styles.titleDecoration} />
              </div>

              {description && <p className={styles.description}>{description}</p>}

              {note && (
                <div className={styles.note}>
                  <span className={styles.noteIcon}>✦</span>
                  <p>{note}</p>
                </div>
              )}

              {(allergens.length > 0 || allergenNote) && (
                <aside className={styles.allergyBox}>
                  <div className={styles.allergyHeading}>
                    <ChefPigBadge className={styles.allergyPig} />
                    <h3>{ui.allergyTitle}</h3>
                  </div>

                  {allergens.length > 0 && (
                    <div className={styles.allergenTags}>
                      {allergens.map((key: AllergenKey) => (
                        <span key={key} className={styles.allergenTag}>
                          {allergenLabels[key]?.[currentLocale] ||
                            allergenLabels[key]?.ja}
                        </span>
                      ))}
                    </div>
                  )}

                  {allergenNote && (
                    <p className={styles.allergyDescription}>{allergenNote}</p>
                  )}

                  <p className={styles.allergyAsk}>{ui.allergyAsk}</p>
                </aside>
              )}
            </div>

            <div className={styles.contentFooter}>
              <div className={styles.footerBrandWrap}>
                <ChefPigBadge className={styles.footerPig} />
                <span className={styles.footerBrand}>とんかつ にいむら</span>
              </div>

              <button
                type="button"
                className={styles.doneButton}
                onClick={onClose}
              >
                {ui.close}
                <span className={styles.doneArrow}>×</span>
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* LIGHTBOX PHÓNG TO & ZOOM ẢNH */}
      {lightboxOpen && (
        <div
          className={styles.lightboxBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={name}
          onClick={() => {
            setLightboxOpen(false);
            setZoom(1);
            setPan({ x: 0, y: 0 });
          }}
        >
          <div
            className={styles.lightboxToolbar}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.zoomBtn}
              onClick={() => updateZoom(zoom - 0.5)}
              disabled={zoom <= MIN_ZOOM}
              aria-label={ui.zoomOut}
            >
              −
            </button>
            <button
              type="button"
              className={styles.zoomReadout}
              onClick={() => updateZoom(1)}
              title={ui.resetZoom}
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              className={styles.zoomBtn}
              onClick={() => updateZoom(zoom + 0.5)}
              disabled={zoom >= MAX_ZOOM}
              aria-label={ui.zoomIn}
            >
              +
            </button>
            <button
              type="button"
              className={styles.zoomCloseBtn}
              onClick={() => {
                setLightboxOpen(false);
                setZoom(1);
                setPan({ x: 0, y: 0 });
              }}
              aria-label={ui.close}
            >
              ×
            </button>
          </div>

          <div
            className={styles.lightboxStage}
            onClick={(e) => e.stopPropagation()}
            onWheel={handleWheelZoom}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onDoubleClick={() => updateZoom(zoom > 1 ? 1 : 2)}
            style={{
              cursor: zoom > 1 ? "grab" : "zoom-in",
            }}
          >
            <div
              className={styles.lightboxCanvas}
              style={{
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
              }}
            >
              <img
                src={`/images/osusume/${item.image}`}
                alt={name}
                className={styles.lightboxImg}
                draggable={false}
              />
            </div>
          </div>
        </div>
      )}
    </>,
    document.body
  );
}