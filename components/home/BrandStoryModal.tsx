
"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import styles from "./BrandStoryModal.module.css";
import { brandStoryModalDictionary } from "@/app/data/brand";
import type { Locale } from "@/app/i18n";

interface BrandStoryModalProps {
  locale: Locale;
  isOpen: boolean;
  onClose: () => void;
}

export default function BrandStoryModal({
  locale,
  isOpen,
  onClose,
}: BrandStoryModalProps) {
  const t = brandStoryModalDictionary[locale] || brandStoryModalDictionary.ja;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      className={styles.backdrop}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="brand-modal-title"
      >
        <div className={styles.sheetHandle} aria-hidden="true" />

        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label={t.close}
        >
          <span />
          <span />
        </button>

        <div className={styles.modalScroll}>
          <div className={styles.modalHero}>
            <Image
              src="/images/brand/chef-story.webp"
              alt={t.imageAlt}
              fill
              priority
              sizes="(max-width: 800px) 100vw, 900px"
              className={styles.heroImage}
            />

            <div className={styles.heroOverlay} />

            <div className={styles.heroContent}>
              <span className={styles.heroEyebrow}>
                {t.eyebrow}
              </span>

              <h2 id="brand-modal-title">
                {t.title}
              </h2>

              <p>{t.heroDescription}</p>
            </div>

            <span className={styles.heroEst}>
              {t.established}
            </span>
          </div>

          <div className={styles.content}>
            <div className={styles.introBlock}>
              <span className={styles.kicker}>
                {t.introKicker}
              </span>

              <h3>{t.introTitle}</h3>

              <p>{t.introDescription}</p>
            </div>

            <div className={styles.goldDivider}>
              <span />
              <i />
              <span />
            </div>

            <div className={styles.valuesGrid}>
              <article>
                <span className={styles.valueNumber}>01</span>
                <h4>{t.value1Title}</h4>
                <p>{t.value1Description}</p>
              </article>

              <article>
                <span className={styles.valueNumber}>02</span>
                <h4>{t.value2Title}</h4>
                <p>{t.value2Description}</p>
              </article>

              <article>
                <span className={styles.valueNumber}>03</span>
                <h4>{t.value3Title}</h4>
                <p>{t.value3Description}</p>
              </article>
            </div>

            <div className={styles.closing}>
              <span className={styles.closingLine} />
              <p>{t.closingMessage}</p>
              <span className={styles.closingSub}>
                {t.closingSub}
              </span>
            </div>

            <button
              type="button"
              className={styles.bottomClose}
              onClick={onClose}
            >
              <span>{t.close}</span>
              <span aria-hidden="true">×</span>
            </button>
          </div>
        </div>
      </section>
    </div>,
    document.body
  );
}
