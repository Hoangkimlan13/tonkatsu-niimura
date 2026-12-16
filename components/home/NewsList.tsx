
"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import type { Locale } from "@/app/i18n";
import NewsDetailModal from "./NewsDetailModal";
import type { NewsDetailItem } from "./NewsDetailModal";
import styles from "./NewsList.module.css";

export type NewsItem = NewsDetailItem;

interface NewsListProps {
  data: NewsItem[];
  locale: Locale;
}

const NEWS_PER_PAGE = 4;
const MAX_NEWS = 20;

const sectionTitles: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    fallback: string;
    previous: string;
    next: string;
    page: string;
  }
> = {
  ja: {
    eyebrow: "NEWS",
    title: "最新情報",
    subtitle: "お店からのお知らせや最新情報をお届けします。",
    fallback: "とんかつ にいむら",
    previous: "前のお知らせ",
    next: "次のお知らせ",
    page: "ページ",
  },
  en: {
    eyebrow: "NEWS",
    title: "Latest News",
    subtitle: "Discover the latest news and updates from Niimura.",
    fallback: "Tonkatsu Niimura",
    previous: "Previous News",
    next: "Next News",
    page: "Page",
  },
  vi: {
    eyebrow: "NEWS",
    title: "Tin tức mới nhất",
    subtitle: "Cập nhật những thông tin và tin tức mới nhất từ Niimura.",
    fallback: "Tonkatsu Niimura",
    previous: "Tin trước",
    next: "Xem thông báo tiếp theo",
    page: "Trang",
  },
  zh: {
    eyebrow: "NEWS",
    title: "最新动态",
    subtitle: "为您带来店铺公告与最新资讯。",
    fallback: "とんかつ にいむら",
    previous: "上一页资讯",
    next: "下一页资讯",
    page: "页",
  },
  ko: {
    eyebrow: "NEWS",
    title: "최신 소식",
    subtitle: "니이무라의 새로운 소식과 매장 안내를 전해드립니다.",
    fallback: "돈카츠 니이무라",
    previous: "이전 소식",
    next: "다음 소식 보기",
    page: "페이지",
  },
};

export default function NewsList({
  data = [],
  locale,
}: NewsListProps) {
  const current = sectionTitles[locale] ?? sectionTitles.ja;

  // Chỉ lấy tối đa 20 tin mới nhất.
  const allItems = (data ?? []).slice(0, MAX_NEWS);

  // Tính số trang.
  const totalPages = Math.ceil(allItems.length / NEWS_PER_PAGE);

  // Trang hiện tại.
  const [currentPage, setCurrentPage] = useState(0);

  // Chỉ render 4 tin của trang hiện tại.
  const items = allItems.slice(
    currentPage * NEWS_PER_PAGE,
    (currentPage + 1) * NEWS_PER_PAGE
  );

  // Modal chi tiết tin tức.
  const [selectedNews, setSelectedNews] =
    useState<NewsDetailItem | null>(null);

  const closeModal = () => {
    setSelectedNews(null);
  };

  // Chuyển trang.
  const goToPrevious = () => {
    setCurrentPage((page) => Math.max(0, page - 1));
  };

  const goToNext = () => {
    setCurrentPage((page) =>
      Math.min(totalPages - 1, page + 1)
    );
  };

  const hasPrevious = currentPage > 0;
  const hasNext = currentPage < totalPages - 1;

  return (
    <section className={styles.newsSection} id="news">

      {/* Decorative background */}
      <div className={styles.sakuraDecoration} aria-hidden="true">
        <span>✿</span>
        <span>✿</span>
        <span>✿</span>
      </div>

      {/* Hero banner */}
      <header className={styles.hero}>
        <div className={styles.heroOverlay} />

        <div className={styles.heroDecoration} aria-hidden="true">
          <span>✿</span>
          <span>✿</span>
          <span>✿</span>
        </div>

        <div className={styles.heroContent}>
          <div className={styles.ornament}>
            <span />
            <i>✿</i>
            <span />
          </div>

          <p className={styles.eyebrow}>
            {current.eyebrow}
          </p>

          <h2>{current.title}</h2>

          <p className={styles.subtitle}>
            {current.subtitle}
          </p>
        </div>

        <span className={styles.heroBrand}>
          TONKATSU NIIMURA
        </span>
      </header>

      {/* Wave divider */}
      <div
        className={styles.heroWaveDivider}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          className={styles.waveSvg}
        >
          <defs>
            <pattern
              id="niimura-hero-seigaiha"
              width="72"
              height="36"
              patternUnits="userSpaceOnUse"
            >
              <circle
                cx="36"
                cy="36"
                r="32"
                fill="none"
                stroke="#d9b96f"
                strokeWidth="1.5"
                opacity="0.72"
              />

              <circle
                cx="36"
                cy="36"
                r="23"
                fill="none"
                stroke="#d9b96f"
                strokeWidth="1.35"
                opacity="0.55"
              />

              <circle
                cx="36"
                cy="36"
                r="14"
                fill="none"
                stroke="#c4933f"
                strokeWidth="1.2"
                opacity="0.4"
              />

              <circle
                cx="0"
                cy="36"
                r="32"
                fill="none"
                stroke="#d9b96f"
                strokeWidth="1.5"
                opacity="0.72"
              />

              <circle
                cx="72"
                cy="36"
                r="32"
                fill="none"
                stroke="#d9b96f"
                strokeWidth="1.5"
                opacity="0.72"
              />
            </pattern>
          </defs>

          <path
            d="M0,18 Q360,0 720,18 T1440,18 L1440,96 L0,96 Z"
            fill="#fffaf0"
          />

          <path
            d="M0,26 Q360,8 720,26 T1440,26 L1440,96 L0,96 Z"
            fill="url(#niimura-hero-seigaiha)"
          />
        </svg>
      </div>

      {/* News list */}
      <div className={styles.container}>
        <div className={styles.newsList}>

          {items.length > 0 ? (
            items.map((item, index) => {
              const title =
                item.title[locale] ||
                item.title.ja ||
                current.fallback;

              const category =
                item.category[locale] ||
                item.category.ja ||
                "NEWS";

              return (
                <button
                  key={item.slug}
                  type="button"
                  className={styles.newsItem}
                  style={
                    {
                      "--item-index": index,
                    } as CSSProperties
                  }
                  onClick={() => setSelectedNews(item)}
                  aria-label={`${title} - ${item.date}`}
                >
                  {/* Thumbnail */}
                  <div className={styles.thumbnail}>
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={title}
                        fill
                        sizes="(max-width: 700px) 34vw, 260px"
                        className={styles.thumbnailImage}
                      />
                    ) : (
                      <div className={styles.thumbnailFallback}>
                        <span>NIIMURA</span>
                        <i>とんかつ</i>
                      </div>
                    )}
                  </div>

                  {/* News content */}
                  <div className={styles.newsContent}>
                    <div className={styles.meta}>
                      <time className={styles.date}>
                        {item.date}
                      </time>

                      <span className={styles.category}>
                        {category}
                      </span>
                    </div>

                    <h3 className={styles.newsTitle}>
                      {title}
                    </h3>
                  </div>

                  {/* Arrow */}
                  <span
                    className={styles.arrow}
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24" fill="none">
                      <path
                        d="M8 4L16 12L8 20"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>
              );
            })
          ) : (
            <p className={styles.empty}>
              {locale === "ja"
                ? "現在、お知らせはありません。"
                : locale === "vi"
                  ? "Hiện chưa có tin tức."
                  : locale === "ko"
                    ? "현재 등록된 소식이 없습니다."
                    : locale === "zh"
                      ? "目前暂无资讯。"
                      : "There are no news updates yet."}
            </p>
          )}

        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            className={styles.pagination}
            aria-label="News pagination"
          >
            {/* Previous */}
            <button
              type="button"
              className={styles.paginationButton}
              onClick={goToPrevious}
              disabled={!hasPrevious}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M16 4L8 12L16 20"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <span>{current.previous}</span>
            </button>

            {/* Page number */}
            <div
              className={styles.paginationInfo}
              aria-live="polite"
            >
              <span className={styles.currentPage}>
                {String(currentPage + 1).padStart(2, "0")}
              </span>

              <span className={styles.pageDivider}>/</span>

              <span className={styles.totalPages}>
                {String(totalPages).padStart(2, "0")}
              </span>

              <span className={styles.pageLabel}>
                {current.page}
              </span>
            </div>

            {/* Next */}
            <button
              type="button"
              className={styles.paginationButton}
              onClick={goToNext}
              disabled={!hasNext}
            >
              <span>{current.next}</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M8 4L16 12L8 20"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </nav>
        )}
      </div>

      {/* Bottom decoration */}
      <div className={styles.bottomWave} aria-hidden="true">
        <span>✿</span>
        <span>✿</span>
      </div>

      {/* News detail modal */}
      <NewsDetailModal
        item={selectedNews}
        locale={locale}
        onClose={closeModal}
      />

    </section>
  );
}
