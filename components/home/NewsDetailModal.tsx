
"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { Locale } from "@/app/i18n";
import styles from "./NewsDetailModal.module.css";

export interface NewsDetailItem {
  date: string;
  slug: string;
  image?: string;
  title: Record<Locale, string>;
  category: Record<Locale, string>;
  content?: Partial<Record<Locale, string>>;
}

interface NewsDetailModalProps {
  item: NewsDetailItem | null;
  locale: Locale;
  onClose: () => void;
}

const closeLabels: Record<Locale, string> = {
  ja: "閉じる",
  en: "Close",
  vi: "Đóng",
  zh: "关闭",
  ko: "닫기",
};

export default function NewsDetailModal({
  item,
  locale,
  onClose,
}: NewsDetailModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!item) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, onClose]);

  if (!mounted || !item) return null;

  const title = item.title[locale] || item.title.ja;
  const category = item.category[locale] || item.category.ja;

  const content =
    item.content?.[locale] ||
    item.content?.ja ||
    "詳細情報は準備中です。";

  return createPortal(
    <div
      className={styles.overlay}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <article
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="news-detail-title"
      >
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label={closeLabels[locale]}
        >
          <span />
          <span />
        </button>

        <div className={styles.scrollArea}>
          {/* Main image */}
          {item.image && (
            <div className={styles.imageWrapper}>
              <Image
                src={item.image}
                alt={title}
                fill
                priority
                sizes="(max-width: 700px) 100vw, 850px"
                className={styles.image}
              />
              <div className={styles.imageOverlay} />

              <span className={styles.imageBrand}>
                TONKATSU NIIMURA
              </span>
            </div>
          )}

          {/* Article */}
          <div className={styles.article}>
            <div className={styles.ornament}>
              <span />
              <i>✿</i>
              <span />
            </div>

            <p className={styles.eyebrow}>
              TONKATSU NIIMURA
            </p>

            <div className={styles.meta}>
              <time dateTime={item.date.replaceAll(".", "-")}>
                {item.date}
              </time>
              <span className={styles.category}>
                {category}
              </span>
            </div>

            <h2 id="news-detail-title" className={styles.title}>
              {title}
            </h2>

            <div className={styles.divider}>
              <span />
            </div>

            <div className={styles.content}>
              {content
                .split(/\n\s*\n/)
                .filter((paragraph) => paragraph.trim())
                .map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
            </div>

            {/* Signature */}
            <div className={styles.signature}>
              <div className={styles.signatureLine} />
              <p>とんかつ にいむら 本店</p>
              <span>SHINJUKU · KABUKICHO</span>
              <span className={styles.since}>SINCE 1961</span>
            </div>

            <button
              type="button"
              className={styles.backButton}
              onClick={onClose}
            >
              <span className={styles.backIcon}>×</span>
              {closeLabels[locale]}
            </button>
          </div>
        </div>
      </article>
    </div>,
    document.body
  );
}
