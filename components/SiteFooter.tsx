"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { dictionary, localizePath, type Locale } from "@/app/i18n";
import { stores } from "@/app/data";
import styles from "./SiteFooter.module.css";

interface SiteFooterProps {
  locale: Locale;
}

export default function SiteFooter({ locale }: SiteFooterProps) {
  const router = useRouter();
  const t = dictionary[locale] || dictionary.ja;
  const hontenStore = stores.find((s) => s.id === "honten") || stores[0];

  const brandSlogan: Record<Locale, string> = {
    ja: "1961年創業、厳選された肉質と職人技が織りなす極上のとんかつをお届けします。",
    en: "Since 1961, delivering premium tonkatsu crafted with selected meats and artisan techniques.",
    vi: "Từ năm 1961, mang đến những phần Tonkatsu thượng hạng được chế tác tinh xảo từ nguyên liệu tuyển chọn.",
    zh: "始于1961年，凭匠心工艺与精选食材，呈献极致美味的炸猪排。",
    ko: "1961년 창업래, 엄선된 육질과 장인의 기술로 빚어내는 최고의 돈카츠를 선사합니다.",
  };

  const columnTitles: Record<Locale, { map: string; service: string; headquarter: string }> = {
    ja: { map: "サイトマップ", service: "サービス", headquarter: "本店情報" },
    en: { map: "SITEMAP", service: "SERVICES", headquarter: "MAIN STORE" },
    vi: { map: "SƠ ĐỒ TRANG", service: "DỊCH VỤ", headquarter: "TRỤ SỞ CHÍNH" },
    zh: { map: "网站地图", service: "门店服务", headquarter: "总店信息" },
    ko: { map: "사이트맵", service: "서비스", headquarter: "본점 안내" },
  };

  const legalLabels: Record<
    Locale,
    { terms: string; privacy: string }
  > = {
    ja: {
      terms: "利用規約",
      privacy: "プライバシーポリシー",
    },
    en: {
      terms: "Terms of Service",
      privacy: "Privacy Policy",
    },
    vi: {
      terms: "Điều khoản dịch vụ",
      privacy: "Chính sách bảo mật",
    },
    zh: {
      terms: "服务条款",
      privacy: "隐私政策",
    },
    ko: {
      terms: "이용약관",
      privacy: "개인정보 처리방침",
    },
  };

  const titles = columnTitles[locale] || columnTitles.ja;

  const sitemapLinks = [
    { id: "home", label: t.home },
    { id: "about", label: t.about },
    { id: "menu", label: t.menu },
    { id: "store", label: t.store },
    { id: "news", label: t.news },
  ];

  const handleScroll = (e: MouseEvent<HTMLAnchorElement>, targetId: string) => {
    const baseHomePath = localizePath("/", locale);
    const element = document.getElementById(targetId);

    if (element) {
      e.preventDefault();
      const headerOffset = 72;
      const top = element.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top, behavior: "smooth" });
      return;
    }

    e.preventDefault();
    router.push(`${baseHomePath}#${targetId}`);
  };

  const telDisplay = hontenStore?.tel || "03-3200-5900";
  const telHref = `tel:${telDisplay.replace(/[^+\d]/g, "")}`;
  const addressDisplay = hontenStore?.address || "東京都新宿区歌舞伎町1-23-10";
  const hoursDisplay =
    hontenStore?.hours?.[locale] || hontenStore?.hours?.ja || "受付時間 11:00〜23:00";

  return (
    <footer className={styles.footer}>
      {/* DẢI KEM TRÊN + HUY HIỆU NỀN TỐI CHO LOGO TRẮNG NỔI BẬT + SÓNG UỐN XUỐNG */}
      <div className={styles.topCreamBand}>
        <div className={styles.topCreamInner}>
          <a
            href={`${localizePath("/", locale)}#home`}
            onClick={(e) => handleScroll(e, "home")}
            className={styles.brandLogoBadge}
            aria-label={t.siteName}
          >
            <img
              src="/images/logo.webp"
              alt={t.siteName}
              className={styles.logoImage}
            />
          </a>

          <span className={styles.brandDivider} aria-hidden="true" />

          <div className={styles.socialWrapper}>
            {/* Instagram */}
            <a
              href="https://www.instagram.com/tonkatsuniimura/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.iconLink}
              title="Instagram"
              aria-label="Instagram"
            >
              <svg className={styles.svgIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
                <circle cx="12" cy="12" r="3.8" />
                <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>

            {/* Google */}
            <a
              href={
                hontenStore?.mapsLink ||
                "https://www.google.co.jp/maps/place/Niimura+Main+Store/@35.6945993,139.6986224,17z"
              }
              target="_blank"
              rel="noopener noreferrer"
              className={styles.iconLink}
              title="Google Maps"
              aria-label="Google Maps"
            >
              <span className={styles.gIconText}>G</span>
            </a>

            {/* TripAdvisor */}
            <a
              href="https://www.tripadvisor.jp/Restaurant_Review-g14133667-d1687503-Reviews-Tonkatsu_Niimura_Main_Branch-Kabukicho_Shinjuku_Tokyo_Tokyo_Prefecture_Kanto.html"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.iconLink}
              title="Tripadvisor"
              aria-label="Tripadvisor"
            >
              <svg className={styles.svgIcon} viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.006 4.295c-2.67 0-5.338.784-7.645 2.353H0l1.963 2.135a5.997 5.997 0 0 0 4.04 10.43 5.976 5.976 0 0 0 4.075-1.6L12 19.705l1.922-2.09a5.972 5.972 0 0 0 4.072 1.598 6 6 0 0 0 6-5.998 5.982 5.982 0 0 0-1.957-4.432L24 6.648h-4.35a13.573 13.573 0 0 0-7.644-2.353zM12 6.255c1.531 0 3.063.303 4.504.903C13.943 8.138 12 10.43 12 13.1c0-2.671-1.942-4.962-4.504-5.942A11.72 11.72 0 0 1 12 6.256zM6.002 9.157a4.059 4.059 0 1 1 0 8.118 4.059 4.059 0 0 1 0-8.118zm11.992.002a4.057 4.057 0 1 1 .003 8.115 4.057 4.057 0 0 1-.003-8.115zm-11.992 1.93a2.128 2.128 0 0 0 0 4.256 2.128 2.128 0 0 0 0-4.256zm11.992 0a2.128 2.128 0 0 0 0 4.256 2.128 2.128 0 0 0 0-4.256z" />
              </svg>
            </a>

            {/* Uber Eats */}
            <a
              href="https://www.ubereats.com/jp/store/%E3%81%A8%E3%82%93%E3%81%8B%E3%81%A4%E3%81%AB%E3%81%84%E3%82%80%E3%82%89%E6%9C%AC%E5%BA%97-tonkatsu-niimura-honten/ZbTMpqvuTa2ox_kYJZ9XKQ?diningMode=DELIVERY&sc=SEARCH_SUGGESTION"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.iconLink}
              title="Uber Eats"
              aria-label="Uber Eats"
            >
              <span className={styles.uberIconText}>
                Uber
                <br />
                Eats
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* PHẦN CHÍNH NỀN ESPRESSO SÂU + VÀNG CHAMPAGNE */}
      <div className={styles.darkBody}>
        <div className={styles.container}>
          <p className={styles.brandDescription}>
            {brandSlogan[locale] || brandSlogan.ja}
          </p>

          <div className={styles.ornamentDivider} aria-hidden="true">
            <span className={styles.dividerLine} />
            <svg className={styles.dividerFlower} viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.5c1.5 2.4 1.5 5 0 7.2-1.5-2.2-1.5-4.8 0-7.2zm7.6 4.4c-.3 2.8-1.9 4.9-4.4 5.9.5-2.7 2.1-4.8 4.4-5.9zm-15.2 0c2.3 1.1 3.9 3.2 4.4 5.9-2.5-1-4.1-3.1-4.4-5.9zm13.4 9.7c-2.6.8-5.1.1-7-1.7 2.6-.7 5.1 0 7 1.7zm-11.6 0c1.9-1.7 4.4-2.4 7-1.7-1.9 1.8-4.4 2.5-7 1.7zM12 13.8c1.2 2.2 1.2 4.8 0 7.2-1.2-2.4-1.2-5 0-7.2z" />
            </svg>
            <span className={styles.dividerLine} />
          </div>

          {/* 2 Cột: サイトマップ & サービス */}
          <div className={styles.navColumnsGrid}>
            <div className={styles.linksColumn}>
              <h3 className={styles.columnTitle}>{titles.map}</h3>
              <nav className={styles.sitemapTwoCol} aria-label="Sitemap">
                {sitemapLinks.map((item) => (
                  <a
                    key={item.id}
                    href={`${localizePath("/", locale)}#${item.id}`}
                    onClick={(e) => handleScroll(e, item.id)}
                    className={styles.linkItem}
                  >
                    <span className={styles.linkChevron}>&gt;</span>
                    <span>{item.label}</span>
                  </a>
                ))}
              </nav>
            </div>

            <div className={styles.linksColumn}>
              <h3 className={styles.columnTitle}>{titles.service}</h3>

              <div className={styles.serviceList}>
                {/* テイクアウト / デリバリー */}
                <a
                  href={`${localizePath("/", locale)}#reservation`}
                  onClick={(e) => handleScroll(e, "reservation")}
                  className={styles.linkItem}
                >
                  <span className={styles.linkChevron}>&gt;</span>
                  <span>{`${t.delivery} / ${t.deliveryAlt}`}</span>
                </a>

                {/* 予約する */}
                <a
                  href={`${localizePath("/", locale)}#reservation`}
                  onClick={(e) => handleScroll(e, "reservation")}
                  className={styles.linkItem}
                >
                  <span className={styles.linkChevron}>&gt;</span>
                  <span>{t.reservation}</span>
                </a>

                {/* お問い合わせ */}
                <a
                  href={`${localizePath("/", locale)}#reservation`}
                  onClick={(e) => handleScroll(e, "reservation")}
                  className={styles.linkItem}
                >
                  <span className={styles.linkChevron}>&gt;</span>
                  <span>{t.contact}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Thanh 本店情報 | 東京都新宿区歌舞伎町1-23-10 > */}
          <a
            href={`${localizePath("/", locale)}#store`}
            onClick={(e) => handleScroll(e, "store")}
            className={styles.storeInfoBanner}
          >
            <span className={styles.storeBannerLeft}>
              <svg className={styles.storeMiniIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 9.5 5.5 5h13L20 9.5" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 9.5c0 1.3 1 2.3 2.5 2.3S9 10.8 9 9.5c0 1.3 1 2.3 3 2.3s3-1 3-2.3c0 1.3 1 2.3 2.5 2.3S20 10.8 20 9.5" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M5.5 11.8V20h13v-8.2" />
              </svg>
              <span className={styles.storeBannerLabel}>{titles.headquarter}</span>
              <span className={styles.storeBannerPipe} aria-hidden="true">|</span>
              <span className={styles.storeBannerAddress}>{addressDisplay}</span>
            </span>
            <span className={styles.storeBannerArrow}>&gt;</span>
          </a>

          <div className={styles.phoneRule} aria-hidden="true" />

          {/* Số điện thoại + Giờ tiếp nhận */}
          <div className={styles.phoneRow}>
            <a href={telHref} className={styles.phoneLink}>
              <svg className={styles.phoneIcon} viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.24 1.01l-2.21 2.2z" />
              </svg>
              <span>{telDisplay}</span>
            </a>
            <span className={styles.phoneHours}>（{hoursDisplay}）</span>
          </div>

          {/* Bản quyền + Links pháp lý */}
          <div className={styles.bottomSection}>
            <p className={styles.copyright}>
              © 2026 とんかつ にいむら. All rights reserved.
            </p>
            <div className={styles.subLinks}>
              <Link
                href={localizePath("/terms", locale)}
                className={styles.subLinkItem}
              >
                {legalLabels[locale].terms}
              </Link>

              <Link
                href={localizePath("/privacy", locale)}
                className={styles.subLinkItem}
              >
                {legalLabels[locale].privacy}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}