import Link from "next/link";
import type { Locale } from "@/app/i18n";
import { localizePath } from "@/app/i18n";
import {
  TERMS_BY_LOCALE,
  TERMS_SUPPORTED_LOCALES,
} from "@/app/data/terms";
import styles from "./Terms.module.css";

interface Props {
  params: Promise<{ locale: Locale }>;
}

type PigMood = "happy" | "wink" | "sleepy" | "surprised" | "chef";

function CutePig({
  mood = "happy",
  className,
}: {
  mood?: PigMood;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 96"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="24" cy="26" rx="11" ry="14" transform="rotate(-28 24 26)" fill="#f6c4b8" stroke="#4a2c20" strokeWidth="2.4" />
      <ellipse cx="76" cy="26" rx="11" ry="14" transform="rotate(28 76 26)" fill="#f6c4b8" stroke="#4a2c20" strokeWidth="2.4" />

      {mood === "chef" && (
        <g>
          <rect x="35" y="13" width="30" height="9" rx="3" fill="#fffdf9" stroke="#4a2c20" strokeWidth="2.2" />
          <path
            d="M32 14 C26 5, 40 0, 50 5 C60 0, 74 5, 68 14 Z"
            fill="#fffdf9"
            stroke="#4a2c20"
            strokeWidth="2.2"
          />
        </g>
      )}

      <ellipse cx="50" cy="54" rx="34" ry="30" fill="#fbd4ca" stroke="#4a2c20" strokeWidth="2.6" />
      <ellipse cx="26" cy="58" rx="6.5" ry="4" fill="#ff9aa2" opacity="0.65" />
      <ellipse cx="74" cy="58" rx="6.5" ry="4" fill="#ff9aa2" opacity="0.65" />

      {mood === "sleepy" && (
        <>
          <path d="M31 48 Q36 53 41 48" fill="none" stroke="#3b2319" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M59 48 Q64 53 69 48" fill="none" stroke="#3b2319" strokeWidth="2.6" strokeLinecap="round" />
        </>
      )}

      {mood === "wink" && (
        <>
          <circle cx="36" cy="48" r="4.4" fill="#2d1a12" />
          <circle cx="34.6" cy="46.4" r="1.5" fill="#ffffff" />
          <path d="M58 48 Q64 44 70 48" fill="none" stroke="#3b2319" strokeWidth="2.6" strokeLinecap="round" />
        </>
      )}

      {mood === "surprised" && (
        <>
          <circle cx="36" cy="47" r="5.2" fill="#ffffff" stroke="#2d1a12" strokeWidth="2.2" />
          <circle cx="36" cy="47" r="2.2" fill="#2d1a12" />
          <circle cx="64" cy="47" r="5.2" fill="#ffffff" stroke="#2d1a12" strokeWidth="2.2" />
          <circle cx="64" cy="47" r="2.2" fill="#2d1a12" />
        </>
      )}

      {(mood === "happy" || mood === "chef") && (
        <>
          <circle cx="36" cy="48" r="4.4" fill="#2d1a12" />
          <circle cx="34.6" cy="46.4" r="1.5" fill="#ffffff" />
          <circle cx="64" cy="48" r="4.4" fill="#2d1a12" />
          <circle cx="62.6" cy="46.4" r="1.5" fill="#ffffff" />
        </>
      )}

      <ellipse cx="50" cy="58" rx="10" ry="7.2" fill="#f3a99b" stroke="#4a2c20" strokeWidth="2.2" />
      <circle cx="46.5" cy="58" r="1.8" fill="#5e3426" />
      <circle cx="53.5" cy="58" r="1.8" fill="#5e3426" />

      {mood === "surprised" ? (
        <ellipse cx="50" cy="71" rx="4.5" ry="5.5" fill="#7a3b32" stroke="#4a2c20" strokeWidth="2" />
      ) : (
        <path
          d="M43 68 Q50 75 57 68"
          fill="none"
          stroke="#4a2c20"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export default async function TermsPage({ params }: Props) {
  const { locale } = await params;

  const currentLocale: Locale = TERMS_SUPPORTED_LOCALES.includes(locale)
    ? locale
    : "ja";

  const content = TERMS_BY_LOCALE[currentLocale] ?? TERMS_BY_LOCALE.ja;
  const { labels: t, sections } = content;

  return (
    <main className={styles.page}>
      <div className={styles.pigDecorLayer} aria-hidden="true">
        <CutePig mood="happy" className={`${styles.pig} ${styles.pig1}`} />
        <CutePig mood="wink" className={`${styles.pig} ${styles.pig2}`} />
        <CutePig mood="sleepy" className={`${styles.pig} ${styles.pig3}`} />
        <CutePig mood="surprised" className={`${styles.pig} ${styles.pig4}`} />
        <CutePig mood="chef" className={`${styles.pig} ${styles.pig5}`} />
        <CutePig mood="happy" className={`${styles.pig} ${styles.pig6}`} />
      </div>

      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>{t.eyebrow}</p>
          <h1 className={styles.title}>{t.title}</h1>
          <p className={styles.lead}>{t.lead}</p>
          <div className={styles.divider} />
        </header>

        <article className={styles.card}>
          <p className={styles.updated}>{t.updated}</p>

          {sections.map((section, index) => (
            <section
              key={section.title}
              className={
                index === sections.length - 1
                  ? `${styles.section} ${styles.sectionLast}`
                  : styles.section
              }
            >
              <h2 className={styles.sectionTitle}>{section.title}</h2>

              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className={styles.paragraph}>
                  {paragraph}
                </p>
              ))}

              {section.list && (
                <ul className={styles.list}>
                  {section.list.map((item) => (
                    <li key={item} className={styles.listItem}>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>

        <div className={styles.backWrap}>
          <Link href={localizePath("/", locale)} className={styles.backLink}>
            ← {t.home}
          </Link>
        </div>
      </div>
    </main>
  );
}