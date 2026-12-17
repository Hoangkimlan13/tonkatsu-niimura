"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import styles from "./SiteHeader.module.css";
import { languageOptions, dictionary, localizePath, type Locale } from "@/app/i18n";

const RESERVATION_URL = "https://r.gnavi.co.jp/b178000/";

const GlobeIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
    <circle cx="12" cy="12" r="9.5" />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.5 12h19M12 2.5a14.5 14.5 0 0 1 3.8 9.5 14.5 14.5 0 0 1-3.8 9.5 14.5 14.5 0 0 1-3.8-9.5A14.5 14.5 0 0 1 12 2.5z"
    />
  </svg>
);

const ChevronDownIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

const ChevronRightIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 6l6 6-6 6" />
  </svg>
);

const PhoneIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6.6 3.5h3l1.4 3.7-2 1.6a14.5 14.5 0 0 0 6.2 6.2l1.6-2 3.7 1.4v3a2 2 0 0 1-2.2 2A16.8 16.8 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"
    />
  </svg>
);

const CalendarIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
    <path strokeLinecap="round" d="M8 3v4M16 3v4M3.5 10h17" />
    <circle cx="8.5" cy="14" r="1" fill="currentColor" stroke="none" />
    <circle cx="12" cy="14" r="1" fill="currentColor" stroke="none" />
    <circle cx="15.5" cy="14" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const ShopBagIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5.5 8h13l1 12.5h-15L5.5 8z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 8V6.2a3 3 0 0 1 6 0V8" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.6 13.2c.5 1.3 1.4 2 2.4 2s1.9-.7 2.4-2" />
  </svg>
);

const NavIcon = ({ name, className }: { name: string; className?: string }) => {
  switch (name) {
    case "home":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 10.5 12 4l8 6.5V20H4v-9.5z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 20v-5.5h5V20" />
        </svg>
      );

    case "about":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
          <circle cx="12" cy="12" r="8.5" />
          <path strokeLinecap="round" d="M12 11v5.5" />
          <circle cx="12" cy="8" r="1" fill="currentColor" stroke="none" />
        </svg>
      );

    case "menu":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 4v7M5 4v4a2 2 0 0 0 4 0V4M7 11v9" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 4c-1.5 1.8-2.2 4-2.2 6.5 0 1.6.7 2.7 2.2 3v6.5" />
        </svg>
      );

    case "store":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 9.5 5.5 5h13L20 9.5" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 9.5c0 1.4 1 2.5 2.5 2.5S9 10.9 9 9.5c0 1.4 1 2.5 3 2.5s3-1.1 3-2.5c0 1.4 1 2.5 2.5 2.5S20 10.9 20 9.5" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M5.5 12v8h13v-8M9.5 20v-5h5v5" />
        </svg>
      );

    case "news":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 10.5 18 5v13L4 13.5v-3z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 13.5V18c0 1 .7 1.5 1.6 1.5.9 0 1.6-.6 1.6-1.6v-3.8" />
        </svg>
      );

    case "contact":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
          <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
          <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 7.5 7.5 6 7.5-6" />
        </svg>
      );

    case "payment":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
          <rect x="3" y="6" width="18" height="12" rx="2.5" />
          <path strokeLinecap="round" d="M3 10h18" />
          <path strokeLinecap="round" d="M7 14.5h4" />
        </svg>
      );

    

    case "reheat":
      return (
        <svg
          className={className}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Hơi nóng */}
          <path d="M8 6c-1.2-1.2 1.2-2 0-3.2" />
          <path d="M12 5c-1.2-1.2 1.2-2 0-3.2" />
          <path d="M16 6c-1.2-1.2 1.2-2 0-3.2" />

          {/* Miếng tonkatsu */}
          <path d="M6.5 10.5c.5-1 1.5-1.4 2.8-1.2l7.5 1.2c1.5.2 2.2 1.4 1.9 2.7l-.4 1.3c-.3 1.2-1.4 1.9-2.7 1.7l-7.5-1.2c-1.4-.2-2.1-1.4-1.8-2.7l.2-1.8Z" />

          {/* Lớp vỏ chiên giòn */}
          <path d="m8.2 11.2 1 .4m2-.1 1 .4m2-.1 1 .4" />

          {/* Chảo rán */}
          <path d="M4 17.2h13.5c.8 0 1.5.6 1.5 1.3s-.7 1.3-1.5 1.3H4c-.8 0-1.5-.6-1.5-1.3s.7-1.3 1.5-1.3Z" />

          {/* Tay cầm chảo */}
          <path d="M19 18.5h2.5" />
        </svg>
      );



    default:
      return null;
  }
};

interface SiteHeaderProps {
  locale: Locale;
}

export default function SiteHeader({ locale }: SiteHeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const desktopDropdownRef = useRef<HTMLDivElement>(null);
  const mobileDropdownRef = useRef<HTMLDivElement>(null);

  const t = dictionary[locale] || dictionary.ja;

  // Nav DESKTOP: giữ nguyên 6 mục cũ, KHÔNG có payment
  const desktopNavItems = [
    { id: "home", href: "/", label: t.home },
    { id: "about", href: "/about", label: t.about },
    { id: "menu", href: "/menu", label: t.menu },
    { id: "store", href: "/store", label: t.store },
    { id: "reservation", href: "/contact", label: t.contact },
    { id: "news", href: "/news", label: t.news },
  ];

  // Nav MOBILE: thêm payment, và sẽ thêm reheat-guide bên dưới payment
  const mobileNavItems = [
    ...desktopNavItems,
    { id: "payment", href: "/payment", label: t.payment },
  ];

  const getIconForPath = (href: string) => {
    switch (href) {
      case "/":
        return "home";
      case "/about":
        return "about";
      case "/menu":
        return "menu";
      case "/store":
        return "store";
      case "/news":
        return "news";
      case "/contact":
        return "contact";
      case "/payment":
        return "payment";
      default:
        return "home";
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const clickedDesktop = desktopDropdownRef.current?.contains(target);
      const clickedMobile = mobileDropdownRef.current?.contains(target);
      if (!clickedDesktop && !clickedMobile) {
        setIsLangDropdownOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isMenuOpen]);

  const handleLangChange = (targetLocale: Locale) => {
    const nextPath = localizePath(pathname, targetLocale);
    setIsLangDropdownOpen(false);
    setIsMenuOpen(false);
    router.push(nextPath);
  };

  const scrollToSection = (sectionId: string) => {
    setIsMenuOpen(false);
    const basePath = localizePath("/", locale);
    if (pathname !== basePath) {
      router.push(`${basePath}#${sectionId}`);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      const headerOffset = 72;
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const currentLangLabel =
    languageOptions.find((l) => l.code === locale)?.label || locale.toUpperCase();

  return (
    <header
      className={`${styles.siteHeader} ${isScrolled ? styles.headerScrolled : ""} ${
        isMenuOpen ? styles.headerDrawerOpen : ""
      }`}
    >
      <div className={styles.container}>
        {/* LOGO - bấm về #home */}
        <button
          type="button"
          aria-label={`${t.siteName} ${t.home}`}
          onClick={() => scrollToSection("home")}
          className={styles.logoLink}
        >
          <div className={styles.logoWrapper}>
            <Image
              src="/images/logo.webp"
              alt={`${t.siteName} Tonkatsu Dining`}
              fill
              priority
              sizes="(max-width: 767px) 124px, 168px"
              className={styles.logoImage}
            />
          </div>
        </button>

        {/* NAVIGATION - DESKTOP (không có payment) */}
        <nav className={styles.desktopNav} aria-label="Main navigation">
          {desktopNavItems.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={styles.navLink}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* RIGHT ACTIONS (DESKTOP) */}
        <div className={styles.rightActions}>
          <div className={styles.langContainer} ref={desktopDropdownRef}>
            <button
              type="button"
              className={`${styles.customLangBtn} ${isLangDropdownOpen ? styles.customLangBtnActive : ""}`}
              onClick={() => setIsLangDropdownOpen((prev) => !prev)}
              aria-label="Select Language"
              aria-expanded={isLangDropdownOpen}
            >
              <GlobeIcon className={styles.langIcon} />
              <span className={styles.langLabelText}>{currentLangLabel}</span>
              <ChevronDownIcon
                className={`${styles.chevronIcon} ${isLangDropdownOpen ? styles.chevronIconRotated : ""}`}
              />
            </button>

            {isLangDropdownOpen && (
              <div className={styles.langDropdownList}>
                {languageOptions.map((lang) => (
                  <button
                    type="button"
                    key={lang.code}
                    className={`${styles.langDropdownItem} ${locale === lang.code ? styles.langActive : ""}`}
                    onClick={() => handleLangChange(lang.code)}
                  >
                    <span className={styles.bulletActive}>•</span>
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href={RESERVATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.btnReservation}
          >
            <span>{t.reservation}</span>
          </a>
        </div>

        {/* MOBILE CONTROLS */}
        <div className={styles.mobileControls}>
          <div className={styles.mobileLangContainer} ref={mobileDropdownRef}>
            <button
              type="button"
              className={`${styles.mobileLangPill} ${isLangDropdownOpen ? styles.customLangBtnActive : ""}`}
              onClick={() => setIsLangDropdownOpen((prev) => !prev)}
              aria-label="Select Language"
              aria-expanded={isLangDropdownOpen}
            >
              <GlobeIcon className={styles.mobileGlobeIcon} />
              <span className={styles.mobileLangCode}>{currentLangLabel}</span>
              <ChevronDownIcon
                className={`${styles.mobileChevronIcon} ${isLangDropdownOpen ? styles.chevronIconRotated : ""}`}
              />
            </button>

            {isLangDropdownOpen && (
              <div className={styles.langDropdownList}>
                {languageOptions.map((lang) => (
                  <button
                    type="button"
                    key={lang.code}
                    className={`${styles.langDropdownItem} ${locale === lang.code ? styles.langActive : ""}`}
                    onClick={() => handleLangChange(lang.code)}
                  >
                    <span className={styles.bulletActive}>•</span>
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setIsLangDropdownOpen(false);
              setIsMenuOpen((prev) => !prev);
            }}
            className={`${styles.hamburger} ${isMenuOpen ? styles.hamburgerActive : ""}`}
            aria-label={isMenuOpen ? "Close Menu" : "Toggle Menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <span className={styles.closeMark} aria-hidden="true">
                ✕
              </span>
            ) : (
              <>
                <span className={styles.hamburgerLine} />
                <span className={styles.hamburgerLine} />
                <span className={styles.hamburgerLine} />
              </>
            )}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER PANEL */}
      {isMenuOpen && (
        <div
          className={styles.mobileMenu}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Menu"
        >
          {/* HEADER CỐ ĐỊNH */}
          <div className={styles.drawerHeader}>
            <div className={styles.drawerHeaderInner}>
              <div className={styles.drawerHeaderTopRow}>
                <button
                  type="button"
                  onClick={() => scrollToSection("home")}
                  className={styles.drawerTopLogo}
                  aria-label={`${t.siteName} ${t.home}`}
                >
                  <div className={styles.drawerLogoBox}>
                    <Image
                      src="/images/logo.webp"
                      alt={t.siteName}
                      fill
                      sizes="170px"
                      priority
                      className={styles.drawerLogoImg}
                    />
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  className={styles.drawerCloseBtn}
                  aria-label="Close menu"
                >
                  ✕
                </button>
              </div>

              <div className={styles.topActionButtons}>
                <a href="tel:0332005900" className={styles.btnMobilePhone}>
                  <PhoneIcon className={styles.actionIcon} />
                  <span>{t.phoneReservation}</span>
                </a>

                <a
                  href={RESERVATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnMobileReserve}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <CalendarIcon className={styles.actionIcon} />
                  <span>{t.reservation}</span>
                </a>
              </div>
            </div>
          </div>

          {/* PHẦN NỘI DUNG CUỘN */}
          <div className={styles.drawerScrollArea}>
            <div className={styles.drawerSakuraBottom} aria-hidden="true" />
            <div className={styles.drawerWaveBottom} aria-hidden="true" />

            <div className={styles.drawerInner}>
              {/* DANH SÁCH ĐIỀU HƯỚNG (mobile: có thêm payment) */}
              <nav className={styles.mobileLinksGrid} aria-label="Mobile navigation">
                {mobileNavItems.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={styles.mobileNavLink}
                  >
                    <span className={styles.mobileNavLeft}>
                      <NavIcon
                        name={getIconForPath(item.href)}
                        className={styles.mobileNavIcon}
                      />
                      <span className={styles.mobileNavLabel}>{item.label}</span>
                    </span>

                    <ChevronRightIcon className={styles.mobileNavArrow} />
                  </button>
                ))}

                {/* NÚT HƯỚNG DẪN HÂM NÓNG — ngay dưới お支払い方法, chỉ ở mobile */}
                <Link
                  href={localizePath("/delivery", locale)}
                  onClick={() => setIsMenuOpen(false)}
                  className={`${styles.mobileNavLink} ${styles.mobileNavLinkGuide}`}
                >
                  <span className={styles.mobileNavLeft}>
                    <NavIcon name="reheat" className={styles.mobileNavIcon} />
                    <span className={styles.mobileNavLabel}>
                      {t.reheatGuide}
                    </span>
                  </span>

                  <ChevronRightIcon className={styles.mobileNavArrow} />
                </Link>
              </nav>

              {/* TAKEOUT & DELIVERY */}
              <button
                type="button"
                onClick={() => scrollToSection("reservation")}
                className={styles.menuInDeliveryBtn}
              >
                <div className={styles.deliveryLeft}>
                  <ShopBagIcon className={styles.deliveryBagIcon} />

                  <span className={styles.deliveryTextGroup}>
                    <span>{t.delivery}</span>
                    <span>{t.deliveryAlt}</span>
                  </span>

                  <ChevronRightIcon className={styles.deliveryChevron} />
                </div>

                <div className={styles.deliveryImageWrap}>
                  <Image
                    src="/images/reviews/hero.jpg"
                    alt="Takeout & Delivery Tonkatsu"
                    fill
                    sizes="160px"
                    className={styles.deliveryImage}
                  />
                </div>
              </button>

              {/* LANGUAGE */}
              <div className={styles.mobileLangSection}>
                <div className={styles.langBoxHeader}>
                  <GlobeIcon className={styles.langBoxIcon} />
                  <span>Language / 言語</span>
                </div>

                <div className={styles.mobileLangTrack}>
                  {languageOptions.map((lang) => (
                    <button
                      type="button"
                      key={lang.code}
                      className={`${styles.mobileLangTab} ${
                        locale === lang.code ? styles.mobileLangTabActive : ""
                      }`}
                      onClick={() => handleLangChange(lang.code)}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* SOCIAL LINKS */}
              <div className={styles.socialWrapper}>
                <a
                  href="https://www.instagram.com/tonkatsuniimura/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.iconLink}
                  title="Instagram"
                  aria-label="Instagram"
                >
                  <svg className={styles.svgIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
                  </svg>
                </a>

                <a
                  href="https://www.google.co.jp/maps/place/Niimura+Main+Store/@35.6945993,139.6986224,17z"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.iconLink}
                  title="Google Maps"
                  aria-label="Google Maps"
                >
                  <span className={styles.gIconText}>G</span>
                </a>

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

                <a
                  href="https://www.ubereats.com/jp/store/%E3%81%A8%E3%82%93%E3%81%8B%E3%81%A4%E3%81%AB%E3%81%84%E3%82%80%E3%82%89%E6%9C%AC%E5%BA%97-tonkatsu-niimura-honten/ZbTMpqvuTa2ox_kYJZ9XKQ"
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

              <p className={styles.copyright}>
                © 2026 とんかつ にいむら. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}