"use client";

import { useState, useRef, UIEvent } from "react";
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

function GoogleLogo({ size = 26 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

function TripAdvisorLogo({ size = 26 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="#00af87"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
    >
      <title>Tripadvisor</title>
      <path d="M12.006 4.295c-2.67 0-5.338.784-7.645 2.353H0l1.963 2.135a5.997 5.997 0 0 0 4.04 10.43 5.976 5.976 0 0 0 4.075-1.6L12 19.705l1.922-2.09a5.972 5.972 0 0 0 4.072 1.598 6 6 0 0 0 6-5.998 5.982 5.982 0 0 0-1.957-4.432L24 6.648h-4.35a13.573 13.573 0 0 0-7.644-2.353zM12 6.255c1.531 0 3.063.303 4.504.903C13.943 8.138 12 10.43 12 13.1c0-2.671-1.942-4.962-4.504-5.942A11.72 11.72 0 0 1 12 6.256zM6.002 9.157a4.059 4.059 0 1 1 0 8.118 4.059 4.059 0 0 1 0-8.118zm11.992.002a4.057 4.057 0 1 1 .003 8.115 4.057 4.057 0 0 1-.003-8.115zm-11.992 1.93a2.128 2.128 0 0 0 0 4.256 2.128 2.128 0 0 0 0-4.256zm11.992 0a2.128 2.128 0 0 0 0 4.256 2.128 2.128 0 0 0 0-4.256z" />
    </svg>
  );
}

export default function Reviews({ locale }: ReviewsProps) {
  const currentLocale: Locale =
    locale && locale in reviewsData ? locale : "en";
  const ui = dictionary[currentLocale] || dictionary.en;
  const list = reviewsData[currentLocale] || reviewsData.en;

  const [activeIndex, setActiveIndex] = useState(0);
  const [imgFallbacks, setImgFallbacks] = useState<Record<number, string>>({});
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = (e: UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const children = container.querySelectorAll(`.${styles.reviewCard}`);
    if (!children.length) return;

    const containerLeft = container.getBoundingClientRect().left;
    let closestIndex = 0;
    let minDistance = Infinity;

    children.forEach((child, index) => {
      const rect = child.getBoundingClientRect();
      const distance = Math.abs(rect.left - containerLeft);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  };

  const scrollToIndex = (index: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const children = container.querySelectorAll(`.${styles.reviewCard}`);
    const target = children[index] as HTMLElement;
    if (target) {
      container.scrollTo({
        left: target.offsetLeft - container.offsetLeft,
        behavior: "smooth",
      });
      setActiveIndex(index);
    }
  };

  return (
    <section className={styles.reviewsSection} id="reviews">
      {/* Trang trí hoa anh đào góc trên trái */}
      <div className={styles.sakuraTopLeft} aria-hidden="true">
        <svg viewBox="0 0 220 160" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g opacity="0.92">
            <path
              d="M-10 12C25 28 58 44 92 52"
              stroke="#5a3328"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M38 30C52 12 68 8 80 10"
              stroke="#5a3328"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <g transform="translate(48 42) scale(1.1)">
              <path d="M0 0C-12 -18 -4 -34 4 -32C10 -30 10 -14 0 0Z" fill="#f9b4c2" />
              <path d="M0 0C16 -14 32 -8 30 2C28 10 12 8 0 0Z" fill="#f7a1b4" />
              <path d="M0 0C18 8 22 26 12 28C4 30 -2 16 0 0Z" fill="#f9b4c2" />
              <path d="M0 0C-10 16 -26 20 -28 10C-30 2 -14 -2 0 0Z" fill="#f7a1b4" />
              <path d="M0 0C-18 2 -28 -12 -20 -20C-14 -26 -2 -14 0 0Z" fill="#fbd0da" />
              <circle cx="0" cy="0" r="4" fill="#e56b86" />
            </g>
            <g transform="translate(138 24) scale(0.85)">
              <path d="M0 0C-10 -15 -3 -28 4 -26C9 -24 8 -12 0 0Z" fill="#f9b4c2" />
              <path d="M0 0C13 -11 26 -6 24 2C22 8 10 6 0 0Z" fill="#f7a1b4" />
              <path d="M0 0C15 6 18 21 10 23C3 24 -2 13 0 0Z" fill="#fbd0da" />
              <path d="M0 0C-8 13 -21 16 -23 8C-24 1 -11 -2 0 0Z" fill="#f9b4c2" />
              <circle cx="0" cy="0" r="3.5" fill="#e56b86" />
            </g>
            <circle cx="95" cy="14" r="10" fill="#f7a1b4" />
            <circle cx="108" cy="20" r="7" fill="#fbd0da" />
          </g>
        </svg>
      </div>

      {/* Ảnh nền Hero Banner duy nhất lấy từ /images/reviews/hero.jpg */}
      <div className={styles.heroBannerBg} aria-hidden="true">
        <Image
          src={HERO_REVIEW_IMAGE}
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.heroBannerImg}
        />
        <div className={styles.heroBannerScrim} />
      </div>

      {/* Cánh hoa rơi trang trí */}
      <span className={`${styles.petal} ${styles.petal1}`} aria-hidden="true" />
      <span className={`${styles.petal} ${styles.petal2}`} aria-hidden="true" />
      <span className={`${styles.petal} ${styles.petal3}`} aria-hidden="true" />
      <span className={`${styles.petal} ${styles.petal4}`} aria-hidden="true" />

      <div className={styles.container}>
        {/* Phần Header */}
        <div className={styles.heroTopArea}>
          <div className={styles.headerTextCol}>
            <div className={styles.titleDivider} />
            <h2 className={styles.mainTitle}>{ui.title}</h2>
            <p className={styles.subTitle}>{ui.subtitle}</p>
          </div>
        </div>

        {/* 2 Huy hiệu Rating */}
        <div className={styles.trustBadges}>
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.badgePill}
          >
            <GoogleLogo size={34} />
            <div className={styles.badgeTextCol}>
              <div className={styles.badgeScoreRow}>
                <span className={styles.badgeScore}>4.0</span>
                <span className={styles.badgeStars}>
                  ★★★★<span className={styles.emptyBadgeStar}>☆</span>
                </span>
              </div>
              <span className={styles.badgeSub}>
                {ui.googleLabel} (2,030+)
              </span>
            </div>
          </a>

          <a
            href={TRIPADVISOR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.badgePill}
          >
            <TripAdvisorLogo size={34} />
            <div className={styles.badgeTextCol}>
              <div className={styles.badgeScoreRow}>
                <span className={styles.badgeScore}>4.1</span>
                <span className={styles.badgeStars}>
                  ★★★★<span className={styles.emptyBadgeStar}>☆</span>
                </span>
              </div>
              <span className={styles.badgeSub}>
                {ui.taLabel} (103+)
              </span>
            </div>
          </a>
        </div>

        {/* Danh sách thẻ đánh giá */}
        <div
          className={styles.sliderContainer}
          ref={scrollRef}
          onScroll={handleScroll}
        >
          {list.slice(0, 3).map((review, idx) => {
            const photoSrc =
              imgFallbacks[review.id] ||
              review.photo ||
              "/images/menu/kurobuta-rosu.jpg";
            const initialChar = review.name.trim().charAt(0).toUpperCase() || "A";

            return (
              <article key={review.id} className={styles.reviewCard}>
                {/* Cột trái: Avatar chữ cái đầu + Badge Logo nguồn */}
                <div className={styles.avatarCol}>
                  <div className={styles.avatarCircle} aria-hidden="true">
                    <span>{initialChar}</span>
                  </div>
                  <span className={styles.avatarSourceBadge}>
                    {review.source === "google" ? (
                      <GoogleLogo size={18} />
                    ) : (
                      <TripAdvisorLogo size={18} />
                    )}
                  </span>
                </div>

                {/* Cột giữa: Tên + sao + ngày + nội dung */}
                <div className={styles.bodyCol}>
                  <div className={styles.topMeta}>
                    <h3 className={styles.authorName}>{review.name}</h3>
                    <span className={styles.moreDots} aria-hidden="true">
                      ⋮
                    </span>
                  </div>

                  <div className={styles.ratingDateRow}>
                    <span
                      className={styles.stars}
                      aria-label={`${review.rating} / 5`}
                    >
                      {"★".repeat(review.rating)}
                      <span className={styles.emptyStars}>
                        {"★".repeat(5 - review.rating)}
                      </span>
                    </span>
                    <span className={styles.dateText}>{review.date}</span>
                  </div>

                  <p className={styles.comment}>“{review.text}”</p>
                </div>

                {/* Cột phải: Ảnh minh họa món ăn / quán */}
                <a
                  href={review.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.thumbBox}
                  aria-label={`${review.name} - ${ui.verified}`}
                >
                  <Image
                    src={photoSrc}
                    alt={review.name}
                    fill
                    sizes="(max-width: 768px) 110px, 185px"
                    className={styles.thumbImg}
                    onError={() => {
                      if (!imgFallbacks[review.id]) {
                        setImgFallbacks((prev) => ({
                          ...prev,
                          [review.id]:
                            idx % 2 === 0
                              ? "/images/menu/kurobuta-rosu.jpg"
                              : "/images/stores/store-honten.jpg",
                        }));
                      }
                    }}
                  />
                </a>
              </article>
            );
          })}
        </div>

        {/* Điều hướng < · · · · · > và nút View More */}
        <div className={styles.bottomControls}>
          <div className={styles.pagerRow}>
            <button
              type="button"
              className={styles.circleArrowBtn}
              onClick={() => scrollToIndex(Math.max(0, activeIndex - 1))}
              aria-label="Previous review"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <div className={styles.dotsWrap}>
              {[0, 1, 2, 3, 4].map((i) => (
                <button
                  key={i}
                  type="button"
                  className={`${styles.dot} ${
                    activeIndex === i ? styles.activeDot : ""
                  }`}
                  onClick={() => scrollToIndex(Math.min(list.length - 1, i))}
                  aria-label={`Review ${i + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              className={styles.circleArrowBtn}
              onClick={() =>
                scrollToIndex(Math.min(list.length - 1, activeIndex + 1))
              }
              aria-label="Next review"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>

          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.viewMorePill}
          >
            <GoogleLogo size={20} />
            <span>{ui.viewMoreGoogle}</span>
            <span className={styles.pillArrow} aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}