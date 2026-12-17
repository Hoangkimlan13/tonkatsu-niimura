import Link from "next/link";
import { localizePath, type Locale } from "@/app/i18n";
import {
  PRIVACY_BY_LOCALE,
  PRIVACY_SUPPORTED_LOCALES,
} from "@/app/data/privacy";
import styles from "./Privacy.module.css";

interface Props {
  params: Promise<{ locale: Locale }>;
}

function PigFace({ variant = "one" }: { variant?: "one" | "two" | "three" }) {
  return (
    <svg
      className={`${styles.pig} ${styles[`pig${variant}`]}`}
      viewBox="0 0 120 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Tai trái & phải */}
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
      {/* Lòng tai */}
      <path
        d="M25 34L18 19L36 30"
        fill="#e7a69b"
        stroke="#9b6a55"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M95 34L102 19L84 30"
        fill="#e7a69b"
        stroke="#9b6a55"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Khuôn mặt tròn bầu bĩnh */}
      <path
        d="M22 36C34 24 86 24 98 36C108 46 110 62 106 76C101 94 83 103 60 103C37 103 19 94 14 76C10 62 12 46 22 36Z"
        fill="#f6cfc6"
        stroke="#9b6a55"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Lông mày nhẹ */}
      <path
        d="M35 45C38 42.5 42 42 45 43"
        stroke="#9b6a55"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M85 45C82 42.5 78 42 75 43"
        stroke="#9b6a55"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Mắt & ánh mắt */}
      <circle cx="42" cy="56" r="4.6" fill="#3b281e" />
      <circle cx="43.5" cy="54.2" r="1.5" fill="#fffaf2" />
      <circle cx="78" cy="56" r="4.6" fill="#3b281e" />
      <circle cx="79.5" cy="54.2" r="1.5" fill="#fffaf2" />
      {/* Má hồng dịu */}
      <ellipse cx="29" cy="68" rx="7.5" ry="4.5" fill="#e89896" opacity="0.62" />
      <ellipse cx="91" cy="68" rx="7.5" ry="4.5" fill="#e89896" opacity="0.62" />
      {/* Mũi lợn */}
      <ellipse
        cx="60"
        cy="74"
        rx="17.5"
        ry="12"
        fill="#e99a98"
        stroke="#9b6a55"
        strokeWidth="2"
      />
      <ellipse cx="53.5" cy="74" rx="2.8" ry="3.8" fill="#7d4d46" />
      <ellipse cx="66.5" cy="74" rx="2.8" ry="3.8" fill="#7d4d46" />
      {/* Miệng cười mỉm */}
      <path
        d="M53 90C56.5 93.5 63.5 93.5 67 90"
        stroke="#7d4d46"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;

  const currentLocale: Locale = PRIVACY_SUPPORTED_LOCALES.includes(locale)
    ? locale
    : "ja";

  const t = PRIVACY_BY_LOCALE[currentLocale] ?? PRIVACY_BY_LOCALE.ja;

  return (
    <main className={styles.page}>
      <div className={styles.decorations} aria-hidden="true">
        <PigFace variant="one" />
        <PigFace variant="two" />
        <PigFace variant="three" />
      </div>

      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            {t.eyebrow}
            <span className={styles.eyebrowLine} />
          </div>

          <h1 className={styles.title}>{t.title}</h1>
          <p className={styles.lead}>{t.lead}</p>

          <div className={styles.titleDecoration}>
            <span />
            <span className={styles.titleDiamond}>✦</span>
            <span />
          </div>
        </header>

        <div className={styles.document}>
          <div className={styles.documentTop}>
            <span className={styles.documentLabel}>NIIMURA / PRIVACY</span>
            <span className={styles.updated}>{t.updated}</span>
          </div>

          <div className={styles.sections}>
            {t.sections.map((section, index) => (
              <section className={styles.section} key={section.title}>
                <div className={styles.sectionHeading}>
                  <span className={styles.sectionNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2>{section.title}</h2>
                </div>

                <div className={styles.sectionBody}>
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ))}

                  {section.list && (
                    <ul>
                      {section.list.map((item, itemIndex) => (
                        <li key={itemIndex}>{item}</li>
                      ))}
                    </ul>
                  )}

                  {section.note && (
                    <div className={styles.note}>
                      <span className={styles.noteIcon}>✦</span>
                      <span>{section.note}</span>
                    </div>
                  )}

                  {section.contact && (
                    <div className={styles.contactCard}>
                      <div className={styles.contactPig}>
                        <PigFace variant="two" />
                      </div>

                      <div className={styles.contactDetails}>
                        <p>
                          <strong>{t.businessLabel}：</strong>
                          {t.businessName}
                        </p>
                        <p>
                          <strong>{t.addressLabel}：</strong>
                          {t.address}
                        </p>
                        <p>
                          <strong>{t.contactLabel}：</strong>
                          {t.contact}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </section>
            ))}
          </div>

          <div className={styles.documentBottom}>
            <span>TONKATSU NIIMURA</span>
            <span>EST. 1961</span>
          </div>
        </div>

        <div className={styles.footerAction}>
          <div className={styles.footerPig}>
            <PigFace variant="three" />
          </div>

          <Link
            href={localizePath("/", currentLocale)}
            className={styles.homeButton}
          >
            <span aria-hidden="true">←</span>
            {t.home}
          </Link>

          <p className={styles.footerCaption}>Thank you for visiting Niimura.</p>
        </div>
      </div>
    </main>
  );
}