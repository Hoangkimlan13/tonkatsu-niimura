
"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import styles from "./BrandStory.module.css";
import BrandStoryModal from "./BrandStoryModal";
import { type Locale } from "@/app/i18n";
import { brandDictionary } from "@/app/data/brand";

interface BrandStoryProps {
  locale: Locale;
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 16" aria-hidden="true">
      <path
        d="M1 8h21M15 1l7 7-7 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FeatureIcon({ type }: { type: "diamond" | "chef" | "heart" }) {
  if (type === "diamond") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path
          d="M10 17 17 8h14l7 9-14 23L10 17Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="m10 17 28 0M17 8l7 32L31 8M10 17l14 23 14-23"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === "chef") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path
          d="M13 25c-4 0-7-3-7-7s3-7 7-7c1-5 5-8 10-8s9 3 10 8c4 0 7 3 7 7s-3 7-7 7v15H13V25Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M13 25h20M17 33h16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path
        d="M24 40S5 29 5 16c0-6 4-10 10-10 4 0 7 2 9 6 2-4 5-6 9-6 6 0 10 4 10 10 0 13-19 24-19 24Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const featureIcons = ["diamond", "chef", "heart"] as const;

export default function BrandStory({ locale }: BrandStoryProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const t = brandDictionary[locale] || brandDictionary.ja;

  const openModal = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const features = [
    { icon: featureIcons[0], title: t.f1Title, desc: t.f1Desc },
    { icon: featureIcons[1], title: t.f2Title, desc: t.f2Desc },
    { icon: featureIcons[2], title: t.f3Title, desc: t.f3Desc },
  ];

  return (
    <>
      <section className={styles.brandStorySection}>
        {/* OUR STORY */}
        <div className={styles.storySection}>
          <div className={styles.storyInner}>
            <div className={styles.storyCopy}>
              <div className={styles.sectionLabel}>
                <span>{t.eyebrow}</span>
                <span className={styles.labelLine} />
              </div>

              <h2 className={styles.storyTitle}>
                {t.mainTitle}
              </h2>

              <p className={styles.storyDescription}>
                {t.philosophy}
              </p>

              <button
                type="button"
                className={styles.storyButton}
                onClick={openModal}
                aria-haspopup="dialog"
                aria-expanded={isModalOpen}
              >
                <span>{t.buttonText}</span>
                <span className={styles.buttonArrow}>
                  <ArrowIcon />
                </span>
              </button>
            </div>

            <div className={styles.storyVisual}>
              <div className={styles.brushCircle} />
              <div className={styles.storyImageFrame}>
                <Image
                  src="/images/brand/chef-story.webp"
                  alt={t.storyImageAlt}
                  fill
                  sizes="(max-width: 900px) 100vw, 55vw"
                  className={styles.storyImage}
                />
              </div>
              <span className={styles.imageCaption}>
                {t.storyImageCaption}
              </span>
            </div>
          </div>
        </div>

        {/* OUR PHILOSOPHY */}
        <div className={styles.philosophySection} id="craft">
          <Image
            src="/images/brand/tonkatsu-philosophy.webp"
            alt={t.philosophyImageAlt}
            fill
            sizes="100vw"
            className={styles.philosophyImage}
          />

          <div className={styles.philosophyShade} />

          <div className={styles.philosophyInner}>
            <div className={styles.philosophyCopy}>
              <div className={styles.sectionLabel}>
                <span>{t.philosophyEyebrow}</span>
                <span className={styles.labelLine} />
              </div>

              <h2 className={styles.philosophyTitle}>
                {t.philosophyTitle}
              </h2>

              <p className={styles.philosophyDescription}>
                {t.philosophyDesc}
              </p>
            </div>

            <div className={styles.featureGrid}>
              {features.map((feature) => (
                <article
                  className={styles.featureItem}
                  key={feature.title}
                >
                  <div className={styles.featureIcon}>
                    <FeatureIcon type={feature.icon} />
                  </div>
                  <h3 className={styles.featureTitle}>
                    {feature.title}
                  </h3>
                  <p className={styles.featureDescription}>
                    {feature.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM DECORATION */}
        <div className={styles.storyFooter}>
          <span className={styles.footerOrnament} />
          <p>{t.footerMessage}</p>
          <span className={styles.footerOrnament} />
        </div>
      </section>

      <BrandStoryModal
        locale={locale}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </>
  );
}
