"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import type { Locale } from "@/app/i18n";
import {
  reviewsData,
  dictionary,
  GOOGLE_REVIEWS_URL,
  TRIPADVISOR_URL,
  HERO_REVIEW_IMAGE,
} from "@/app/data/reviews";
import styles from "./Reviews.module.css";

interface ReviewsProps {
  locale: Locale;
}

function GoogleLogo({ size = 30 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <path fill="#4285F4" d="M43.6 24.5c0-1.5-.1-3-.4-4.4H24v8.3h11a9.4 9.4 0 0 1-4.1 6.2v5.2h6.7c3.9-3.6 6-8.9 6-15.3Z" />
      <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.7-5.2c-1.8 1.2-4.1 2-6.8 2-5.3 0-9.8-3.6-11.4-8.4H5.7v5.3A20.4 20.4 0 0 0 24 44Z" />
      <path fill="#FBBC05" d="M12.6 27.5a12.3 12.3 0 0 1 0-7.1v-5.3H5.7a20.2 20.2 0 0 0 0 17.7l6.9-5.3Z" />
      <path fill="#EA4335" d="M24 12c3 0 5.7 1 7.8 3.1l5.9-5.9C34.1 5.8 29.5 4 24 4A20.4 20.4 0 0 0 5.7 15.1l6.9 5.3C14.2 15.6 18.7 12 24 12Z" />
    </svg>
  );
}

function TripAdvisorLogo({ size = 30 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="#00a680"
      aria-hidden="true"
    >
      <path d="M24 7c-6.3 0-12.1 1.8-16.5 5H1l4.2 5a13.2 13.2 0 0 0 9.4 22.5c3.6 0 6.8-1.4 9.2-3.8l.2-.2.2.2a13.1 13.1 0 0 0 9.2 3.8 13.2 13.2 0 0 0 9.4-22.5l4.2-5h-6.5C36.1 8.8 30.3 7 24 7Zm-9.4 8.5a8.2 8.2 0 1 1 0 16.4 8.2 8.2 0 0 1 0-16.4Zm18.8 0a8.2 8.2 0 1 1 0 16.4 8.2 8.2 0 0 1 0-16.4ZM14.6 19a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm18.8 0a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />
    </svg>
  );
}

function StarRating({ rating }: { rating: number }) {
  const safeRating = Math.max(0, Math.min(5, rating));

  return (
    <span className={styles.stars} aria-label={`${safeRating} / 5`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span
          key={index}
          className={index < safeRating ? styles.starFilled : styles.starEmpty}
        >
          ★
        </span>
      ))}
    </span>
  );
}

export default function Reviews({ locale }: ReviewsProps) {
  const currentLocale: Locale =
    locale && Object.prototype.hasOwnProperty.call(reviewsData, locale)
      ? locale
      : "ja";

  const ui = dictionary[currentLocale] ?? dictionary.ja;

  const list = useMemo(
    () => reviewsData[currentLocale] ?? [],
    [currentLocale]
  );

  const PAGE_SIZE = 4;

  const [pageIndex, setPageIndex] = useState(0);

  // Khi đổi ngôn ngữ, quay lại trang đầu tiên.
  useEffect(() => {
    setPageIndex(0);
  }, [currentLocale]);

  const pageCount = Math.ceil(list.length / PAGE_SIZE);
  const safePageIndex = Math.min(pageIndex, Math.max(0, pageCount - 1));

  const visibleReviews = list.slice(
    safePageIndex * PAGE_SIZE,
    safePageIndex * PAGE_SIZE + PAGE_SIZE
  );

  const goToPage = (nextPage: number) => {
    setPageIndex(Math.max(0, Math.min(nextPage, pageCount - 1)));
  };

  if (!list.length) return null;

  return (
    <section className={styles.reviewsSection} id="reviews">
      {/* HERO */}
      <div className={styles.hero}>
        <Image
          src={HERO_REVIEW_IMAGE}
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.heroImage}
        />

        <div className={styles.heroOverlay} />

        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>{ui.eyebrow}</span>
            <span className={styles.titleLine} />
            <h2 className={styles.mainTitle}>{ui.title}</h2>
            <p className={styles.subTitle}>{ui.subtitle}</p>
          </div>
        </div>

        <span className={`${styles.heroPetal} ${styles.heroPetalOne}`} />
        <span className={`${styles.heroPetal} ${styles.heroPetalTwo}`} />
      </div>

      {/* MAIN CONTENT */}
      <div className={styles.contentArea}>
        <div className={styles.container}>

          {/* RATING SUMMARY */}
          <div className={styles.trustBadges}>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.badgePill}
              aria-label="Google Reviews"
            >
              <span className={styles.badgeLogo}>
                <GoogleLogo size={38} />
              </span>

              <span className={styles.badgeTextCol}>
                <span className={styles.badgeScoreRow}>
                  <strong className={styles.badgeScore}>4.0</strong>
                  <span className={styles.badgeStars}>
                    ★★★★<span>☆</span>
                  </span>
                </span>

                <span className={styles.badgeSub}>
                  {ui.googleLabel} <span>(2,229+)</span>
                </span>
              </span>
            </a>

            <a
              href={TRIPADVISOR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.badgePill}
              aria-label="Tripadvisor Reviews"
            >
              <span className={styles.badgeLogo}>
                <TripAdvisorLogo size={38} />
              </span>

              <span className={styles.badgeTextCol}>
                <span className={styles.badgeScoreRow}>
                  <strong className={styles.badgeScore}>4.1</strong>
                  <span className={styles.badgeStars}>
                    ★★★★<span>☆</span>
                  </span>
                </span>

                <span className={styles.badgeSub}>
                  {ui.taLabel} <span>(103+)</span>
                </span>
              </span>
            </a>
          </div>

          {/* REVIEW HEADER */}
          <div className={styles.reviewHeading}>
            <div>
              <span className={styles.reviewEyebrow}>
                GUEST EXPERIENCES
              </span>
              <h3 className={styles.reviewSectionTitle}>
                {ui.reviewsListLabel}
              </h3>
            </div>

            <span className={styles.reviewCount}>
              {list.length} REVIEWS
            </span>
          </div>

          {/* REVIEW GRID: 4 ITEMS PER PAGE */}
          <div
            className={styles.sliderContainer}
            aria-label={ui.reviewsListLabel}
            aria-live="polite"
          >
            {visibleReviews.map((review) => {
              const hasPhoto = Boolean(review.photo);

              return (
                <article
                  key={`${currentLocale}-${review.id}`}
                  className={`${styles.reviewCard} ${
                    hasPhoto ? styles.reviewCardWithPhoto : ""
                  }`}
                >
                  <div className={styles.avatarCol}>
                    <div className={styles.avatarCircle}>
                      <span>
                        {review.name.trim().charAt(0).toLocaleUpperCase() || "N"}
                      </span>
                    </div>

                    <span className={styles.avatarSourceBadge}>
                      {review.source === "google" ? (
                        <GoogleLogo size={19} />
                      ) : (
                        <TripAdvisorLogo size={19} />
                      )}
                    </span>
                  </div>

                  <div className={styles.bodyCol}>
                    <div className={styles.topMeta}>
                      <h4 className={styles.authorName}>
                        {review.name}
                      </h4>

                      <span className={styles.sourceLabel}>
                        {review.source === "google" ? "Google" : "Tripadvisor"}
                      </span>
                    </div>

                    <div className={styles.ratingDateRow}>
                      <StarRating rating={review.rating} />
                      <span className={styles.dateText}>
                        {review.date}
                      </span>
                    </div>

                    <p className={styles.comment}>
                      “{review.text}”
                    </p>
                  </div>

                  {/* Chỉ hiện ảnh thật được đính kèm trong review */}
                  {hasPhoto && (
                    <a
                      href={review.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.thumbBox}
                      aria-label={`${review.name} - ${ui.verified}`}
                    >
                      <Image
                        src={review.photo!}
                        alt=""
                        fill
                        sizes="(max-width: 600px) 72px, 140px"
                        className={styles.thumbImg}
                      />

                      <span
                        className={styles.thumbOpenIcon}
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </a>
                  )}
                </article>
              );
            })}
          </div>

          {/* PAGINATION */}
          <div className={styles.bottomControls}>
            <div className={styles.pagination}>
              <button
                type="button"
                className={styles.circleArrowBtn}
                onClick={() => goToPage(safePageIndex - 1)}
                disabled={safePageIndex === 0}
                aria-label={ui.previousReview}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              <div className={styles.pageIndicator}>
                <span className={styles.currentPage}>
                  {String(safePageIndex + 1).padStart(2, "0")}
                </span>

                <span className={styles.pageDivider}>/</span>

                <span className={styles.totalPages}>
                  {String(pageCount).padStart(2, "0")}
                </span>
              </div>

              <button
                type="button"
                className={styles.circleArrowBtn}
                onClick={() => goToPage(safePageIndex + 1)}
                disabled={safePageIndex >= pageCount - 1}
                aria-label={ui.nextReview}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>

            <span className={styles.pageCaption}>
              {safePageIndex * PAGE_SIZE + 1}
              {" – "}
              {Math.min((safePageIndex + 1) * PAGE_SIZE, list.length)}
              {" / "}
              {list.length}
            </span>

            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.viewMorePill}
            >
              <GoogleLogo size={23} />
              <span>{ui.viewMoreGoogle}</span>
              <span className={styles.pillArrow} aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}