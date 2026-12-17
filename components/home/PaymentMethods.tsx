"use client";

import type { Locale } from "@/app/i18n";
import {
  PAYMENT_BY_LOCALE,
  PAYMENT_SUPPORTED_LOCALES,
} from "@/app/data/payments";
import styles from "./PaymentMethods.module.css";

interface PaymentMethodsProps {
  locale: Locale;
}

const SPLIT_BILL_NOTICE: Record<
  Locale,
  { badge: string; title: string; text: string }
> = {
  ja: {
    badge: "ご利用時のお願い",
    title: "個別会計について",
    text: "個別でのお会計をご希望の場合は、現金でのお支払いをお願いいたします。",
  },
  en: {
    badge: "PLEASE NOTE",
    title: "Separate payments",
    text: "If you would like to pay separately, each payment must be made in cash.",
  },
  vi: {
    badge: "LƯU Ý KHI THANH TOÁN",
    title: "Trường hợp thanh toán riêng",
    text: "Nếu mỗi người muốn thanh toán riêng, nhà hàng chỉ nhận thanh toán bằng tiền mặt.",
  },
  zh: {
    badge: "温馨提示",
    title: "关于分开结账",
    text: "如需分别结账，请使用现金支付。",
  },
  ko: {
    badge: "결제 안내",
    title: "개별 결제 안내",
    text: "각자 따로 결제하시는 경우 현금으로만 결제하실 수 있습니다.",
  },
};

function PigDecor({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M25 36L13 13C11.8 10.5 15.8 8 18.8 10.6L42 26.5"
        fill="#f2c4b8"
        stroke="#9b6a55"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M95 36L107 13C108.2 10.5 104.2 8 101.2 10.6L78 26.5"
        fill="#f2c4b8"
        stroke="#9b6a55"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 36C34 24 86 24 98 36C108 46 110 62 106 76C101 94 83 103 60 103C37 103 19 94 14 76C10 62 12 46 22 36Z"
        fill="#f6cfc6"
        stroke="#9b6a55"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="42" cy="56" r="4.4" fill="#3b281e" />
      <circle cx="43.4" cy="54.3" r="1.4" fill="#fffaf2" />
      <circle cx="78" cy="56" r="4.4" fill="#3b281e" />
      <circle cx="79.4" cy="54.3" r="1.4" fill="#fffaf2" />
      <ellipse cx="29" cy="68" rx="7" ry="4.2" fill="#e89896" opacity="0.62" />
      <ellipse cx="91" cy="68" rx="7" ry="4.2" fill="#e89896" opacity="0.62" />
      <ellipse
        cx="60"
        cy="74"
        rx="17"
        ry="11.5"
        fill="#e99a98"
        stroke="#9b6a55"
        strokeWidth="2"
      />
      <ellipse cx="53.5" cy="74" rx="2.7" ry="3.6" fill="#7d4d46" />
      <ellipse cx="66.5" cy="74" rx="2.7" ry="3.6" fill="#7d4d46" />
      <path
        d="M53.5 90C56.8 93.2 63.2 93.2 66.5 90"
        stroke="#7d4d46"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CreditCardIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect
        x="5"
        y="10"
        width="38"
        height="28"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path d="M5 19H43" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M11 29H22M11 33H17"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TransitIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect
        x="10"
        y="5"
        width="28"
        height="38"
        rx="7"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M16 13H32V27H16V13Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M17 35H31"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <circle cx="18" cy="31" r="1.5" fill="currentColor" />
      <circle cx="30" cy="31" r="1.5" fill="currentColor" />
    </svg>
  );
}

function QrIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect
        x="6"
        y="6"
        width="14"
        height="14"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <rect
        x="28"
        y="6"
        width="14"
        height="14"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <rect
        x="6"
        y="28"
        width="14"
        height="14"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M28 28H34V34H28V28Z M39 28V31 M28 39H31 M36 36H42V42H36V36Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M11 11H15V15H11V11Z M33 11H37V15H33V11Z M11 33H15V37H11V33Z"
        fill="currentColor"
      />
    </svg>
  );
}

const groupIcons = [CreditCardIcon, TransitIcon, QrIcon];

export default function PaymentMethods({ locale }: PaymentMethodsProps) {
  const currentLocale: Locale = PAYMENT_SUPPORTED_LOCALES.includes(locale)
    ? locale
    : "ja";

  const content = PAYMENT_BY_LOCALE[currentLocale] ?? PAYMENT_BY_LOCALE.ja;
  const splitNotice = SPLIT_BILL_NOTICE[currentLocale] ?? SPLIT_BILL_NOTICE.ja;

  return (
    <section className={styles.section}>
      {/* Background decoration */}
      <div className={styles.waveLayer} aria-hidden="true">
        <div className={`${styles.wave} ${styles.wave1}`} />
        <div className={`${styles.wave} ${styles.wave2}`} />
        <div className={`${styles.wave} ${styles.wave3}`} />
      </div>

      <div className={styles.pigLayer} aria-hidden="true">
        <PigDecor className={`${styles.pig} ${styles.pigLeft}`} />
        <PigDecor className={`${styles.pig} ${styles.pigRight}`} />
      </div>

      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            {content.eyebrow}
            <span className={styles.eyebrowLine} />
          </span>

          <h2 className={styles.title}>{content.title}</h2>

          <span className={styles.titleLine} />

          <p className={styles.description}>{content.description}</p>
        </header>

        <div className={styles.groups}>
          {content.groups.map((group, index) => {
            const Icon = groupIcons[index] ?? CreditCardIcon;

            return (
              <article className={styles.group} key={group.subtitle}>
                <div className={styles.groupTop}>
                  <div className={styles.iconWrap}>
                    <Icon />
                  </div>

                  <span className={styles.groupIndex}>0{index + 1}</span>
                </div>

                <div className={styles.groupHeading}>
                  <span className={styles.groupSubtitle}>
                    {group.subtitle}
                  </span>

                  <h3 className={styles.groupTitle}>{group.title}</h3>
                </div>

                <div className={styles.methods}>
                  {group.methods.map((method) => (
                    <span className={styles.method} key={method}>
                      {method}
                    </span>
                  ))}
                </div>

                <span className={styles.cardDecoration} aria-hidden="true" />
              </article>
            );
          })}
        </div>

        <aside className={styles.splitNoticeBox} role="note">
          <div className={styles.noticeIcon} aria-hidden="true">
            <svg viewBox="0 0 48 48" fill="none">
              <circle
                cx="24"
                cy="24"
                r="18"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M24 21V32"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="24" cy="15" r="1.5" fill="currentColor" />
            </svg>
          </div>

          <div className={styles.noticeContent}>
            <span className={styles.splitBadge}>{splitNotice.badge}</span>

            <h3 className={styles.noticeTitle}>{splitNotice.title}</h3>

            <p className={styles.splitText}>{splitNotice.text}</p>
          </div>
        </aside>

        <p className={styles.note}>{content.note}</p>
      </div>
    </section>
  );
}