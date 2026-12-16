"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/app/i18n";
import {
  DELIVERY_CONTENT,
  DEMAE_CAN_URL,
  UBER_EATS_URL,
} from "@/app/data/delivery";
import styles from "./DeliveryGuide.module.css";

type DeliveryGuideProps = {
  locale: Locale;
};

function AnimePigMascot({
  variant = "happy",
  className = "",
}: {
  variant?: "happy" | "chef" | "sleepy";
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 96 88"
      width="72"
      height="66"
      className={className}
      aria-hidden="true"
    >
      <ellipse
        cx="26"
        cy="24"
        rx="11"
        ry="14"
        transform="rotate(-24 26 24)"
        fill="#f6c4b8"
        stroke="#4a2c20"
        strokeWidth="2.4"
      />
      <ellipse
        cx="70"
        cy="24"
        rx="11"
        ry="14"
        transform="rotate(24 70 24)"
        fill="#f6c4b8"
        stroke="#4a2c20"
        strokeWidth="2.4"
      />

      {variant === "chef" && (
        <g>
          <rect
            x="35"
            y="13"
            width="26"
            height="8"
            rx="3"
            fill="#fffdf9"
            stroke="#4a2c20"
            strokeWidth="2.2"
          />
          <path
            d="M33 14 C28 6, 40 2, 48 6 C56 2, 68 6, 63 14 Z"
            fill="#fffdf9"
            stroke="#4a2c20"
            strokeWidth="2.2"
          />
        </g>
      )}

      <ellipse
        cx="48"
        cy="48"
        rx="31"
        ry="27"
        fill="#fbd4ca"
        stroke="#4a2c20"
        strokeWidth="2.5"
      />

      <ellipse cx="27" cy="52" rx="5.5" ry="3.4" fill="#ff9aa2" opacity="0.65" />
      <ellipse cx="69" cy="52" rx="5.5" ry="3.4" fill="#ff9aa2" opacity="0.65" />

      {variant === "sleepy" ? (
        <>
          <path
            d="M31 44 Q35 48 39 44"
            fill="none"
            stroke="#3b2319"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M57 44 Q61 48 65 44"
            fill="none"
            stroke="#3b2319"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <circle cx="35" cy="44" r="4.2" fill="#2d1a12" />
          <circle cx="33.6" cy="42.4" r="1.5" fill="#ffffff" />
          <circle cx="61" cy="44" r="4.2" fill="#2d1a12" />
          <circle cx="59.6" cy="42.4" r="1.5" fill="#ffffff" />
        </>
      )}

      <ellipse
        cx="48"
        cy="52"
        rx="8.5"
        ry="6.2"
        fill="#f3a99b"
        stroke="#4a2c20"
        strokeWidth="2.2"
      />
      <circle cx="45.2" cy="52" r="1.6" fill="#5e3426" />
      <circle cx="50.8" cy="52" r="1.6" fill="#5e3426" />

      <path
        d="M43 60 Q48 64.5 53 60"
        fill="none"
        stroke="#4a2c20"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const DEFAULT_SECONDS = 360;

const FIREWORK_BURSTS = [
  { id: "left", originX: "22%", originY: "26%", delayMs: 80, radius: 64 },
  { id: "right", originX: "78%", originY: "24%", delayMs: 240, radius: 68 },
  { id: "center", originX: "50%", originY: "34%", delayMs: 420, radius: 82 },
] as const;

const FIREWORK_COLORS = [
  "#f3cf88",
  "#ff8fa3",
  "#ffd166",
  "#70d6ff",
  "#ff9770",
  "#caffbf",
] as const;

export default function DeliveryGuide({ locale }: DeliveryGuideProps) {
  const currentLocale: Locale = DELIVERY_CONTENT[locale] ? locale : "ja";
  const t = DELIVERY_CONTENT[currentLocale];

  const [mounted, setMounted] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState<number>(DEFAULT_SECONDS);
  const [seconds, setSeconds] = useState<number>(DEFAULT_SECONDS);
  const [running, setRunning] = useState<boolean>(false);
  const [modalDismissed, setModalDismissed] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!running) return;

    const timer = window.setInterval(() => {
      setSeconds((value) => {
        if (value <= 1) {
          setRunning(false);
          setModalDismissed(false);
          return 0;
        }
        return value - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [running]);

  const isModalOpen = mounted && seconds === 0 && !modalDismissed;

  useEffect(() => {
    if (!isModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalDismissed(true);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  const selectPresetTime = (nextSeconds: number) => {
    setRunning(false);
    setModalDismissed(false);
    setSelectedPreset(nextSeconds);
    setSeconds(nextSeconds);
  };

  const startTimer = () => {
    setModalDismissed(false);
    if (seconds === 0) setSeconds(selectedPreset);
    setRunning(true);
  };

  const resetTimer = () => {
    setRunning(false);
    setModalDismissed(false);
    setSeconds(selectedPreset);
  };

  const handleRestartFromModal = () => {
    setModalDismissed(false);
    setSeconds(selectedPreset);
    setRunning(true);
  };

  const handleCloseModal = () => {
    setModalDismissed(true);
  };

  
    const quickNavItems = [
    { href: "#enjoy", index: "01", label: t.nav[0] },
    { href: "#reheat", index: "02", label: t.nav[1] },
    ];


  const celebrationModal = isModalOpen
    ? createPortal(
        <div
          className={styles.celebrationBackdrop}
          onClick={handleCloseModal}
          role="presentation"
        >
          <div
            className={styles.celebration}
            role="dialog"
            aria-modal="true"
            aria-live="polite"
            aria-labelledby="timer-celebration-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className={styles.celebrationClose}
              onClick={handleCloseModal}
              aria-label="Close"
            >
              ✕
            </button>

            <div className={styles.celebrationGlow} />

            {/* Hiệu ứng pháo hoa nhiều chùm bung tỏa */}
            <div className={styles.fireworksLayer} aria-hidden="true">
              {FIREWORK_BURSTS.map((burst) => (
                <div
                  key={burst.id}
                  className={styles.fireworkCluster}
                  style={
                    {
                      "--fw-x": burst.originX,
                      "--fw-y": burst.originY,
                      "--fw-delay": `${burst.delayMs}ms`,
                    } as CSSProperties
                  }
                >
                  <span className={styles.fireworkRing} />
                  {Array.from({ length: 12 }, (_, rayIndex) => {
                    const angleDeg = rayIndex * 30;
                    const color =
                      FIREWORK_COLORS[rayIndex % FIREWORK_COLORS.length];
                    return (
                      <span
                        key={rayIndex}
                        className={styles.fireworkRay}
                        style={
                          {
                            "--ray-angle": `${angleDeg}deg`,
                            "--ray-dist": `${burst.radius}px`,
                            "--ray-color": color,
                          } as CSSProperties
                        }
                      />
                    );
                  })}
                </div>
              ))}
            </div>

            <div className={styles.celebrationParticles} aria-hidden="true">
              {Array.from({ length: 12 }, (_, i) => (
                <span
                  key={i}
                  style={{ "--particle-index": i } as CSSProperties}
                />
              ))}
            </div>

            <div className={styles.celebrationContent}>
              <div className={styles.successIcon}>
                <svg viewBox="0 0 64 64" aria-hidden="true">
                  <circle cx="32" cy="32" r="28" />
                  <path d="M18 33 L27 42 L46 22" />
                </svg>
              </div>

              <div className={styles.celebrationMascot}>
                <AnimePigMascot variant="chef" />
              </div>

              <span className={styles.celebrationEyebrow}>
                NIIMURA · PERFECT MOMENT
              </span>

              <h3 id="timer-celebration-title">{t.finished}</h3>

              <p className={styles.celebrationText}>
                {currentLocale === "ja" &&
                  "お待たせしました。温め具合を確認して、おいしくお召し上がりください。"}
                {currentLocale === "en" &&
                  "The wait is over. Check that the center is thoroughly heated, then enjoy."}
                {currentLocale === "vi" &&
                  "Thời gian chờ đã kết thúc. Hãy kiểm tra phần giữa đã nóng kỹ trước khi thưởng thức nhé."}
                {currentLocale === "zh" &&
                  "等待结束了。请确认中心部分已经充分加热，再尽情享用。"}
                {currentLocale === "ko" &&
                  "기다림이 끝났습니다. 가운데까지 충분히 데워졌는지 확인한 후 맛있게 드세요."}
              </p>

              <div className={styles.celebrationActions}>
                <button
                  type="button"
                  className={styles.celebrationRestart}
                  onClick={handleRestartFromModal}
                >
                  <span aria-hidden="true">↻</span>
                  {currentLocale === "ja" && "もう一度"}
                  {currentLocale === "en" && "Start again"}
                  {currentLocale === "vi" && "Đếm lại"}
                  {currentLocale === "zh" && "重新计时"}
                  {currentLocale === "ko" && "다시 시작"}
                </button>

                <button
                  type="button"
                  className={styles.celebrationDismiss}
                  onClick={handleCloseModal}
                >
                  {currentLocale === "ja" && "確認しました"}
                  {currentLocale === "en" && "Got it"}
                  {currentLocale === "vi" && "Đã hiểu"}
                  {currentLocale === "zh" && "知道了"}
                  {currentLocale === "ko" && "확인"}
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )
    : null;

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <Image
          src="/images/reviews/hero.jpg"
          alt="Tonkatsu Niimura"
          fill
          priority
          sizes="100vw"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>{t.eyebrow}</span>
          <h1>{t.title}</h1>
          <p>{t.lead}</p>
          <a href="#reheat" className={styles.heroButton}>
            {quickNavItems[1].label} <span aria-hidden="true">↓</span>
          </a>
        </div>
        <span className={styles.heroIndex}>NIIMURA · SHINJUKU</span>
      </section>

      <nav className={styles.jumpNav} aria-label="Guide navigation">
        {quickNavItems.map((item) => (
          <a key={item.href} href={item.href}>
            <span>{item.index}</span>
            <strong>{item.label}</strong>
          </a>
        ))}
      </nav>

      {/* 01. Cách thưởng thức */}
      <section className={`${styles.section} ${styles.waveBg}`} id="enjoy">
        <div className={styles.sectionHeaderRow}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>{t.enjoyTag}</span>
            <h2>{t.enjoyTitle}</h2>
            <p>{t.enjoyLead}</p>
          </div>

          <div className={styles.mascotBox}>
            <span className={styles.mascotBubble}>{t.pigEnjoyBubble}</span>
            <AnimePigMascot variant="happy" className={styles.mascotSvg} />
          </div>
        </div>

        <div className={styles.enjoyList}>
          {t.ways.map(([number, title, text]) => (
            <article className={styles.enjoyItem} key={number}>
              <span className={styles.number}>{number}</span>
              <div className={styles.itemBody}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 02. Hâm nóng tại nhà + Timer */}
      <section className={`${styles.reheatSection} ${styles.waveBg}`} id="reheat">
        <div className={styles.sectionHeaderRow}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>{t.reheatTag}</span>
            <h2>{t.reheatTitle}</h2>
            <p>{t.reheatLead}</p>
          </div>

          <div className={styles.mascotBox}>
            <span className={styles.mascotBubble}>{t.pigReheatBubble}</span>
            <AnimePigMascot variant="sleepy" className={styles.mascotSvg} />
          </div>
        </div>

        <div className={styles.reheatList}>
          {t.reheatSteps.map(([title, text], index) => (
            <article className={styles.reheatItem} key={title}>
              <span>0{index + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.timer}>
          <div className={styles.timerInfo}>
            <span className={styles.smallLabel}>TIMER</span>
            <h3>{t.timerTitle}</h3>
            <p>{t.timerText}</p>

            <div className={styles.presetRow}>
              {t.presets.map((preset) => (
                <button
                  key={preset.seconds}
                  type="button"
                  onClick={() => selectPresetTime(preset.seconds)}
                  className={`${styles.presetBtn} ${
                    selectedPreset === preset.seconds ? styles.presetActive : ""
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`${styles.timerAction} ${
              running && seconds <= 3 ? styles.timerUrgent : ""
            }`}
          >
            <div className={styles.flipClock} aria-live="off">
              <div className={styles.flipUnit}>
                <div className={styles.flipCard}>
                  <span key={`min-${minutes}`} className={styles.flipNumber}>
                    {String(minutes).padStart(2, "0")}
                  </span>
                </div>
                <span className={styles.flipLabel}>{t.min}</span>
              </div>

              <span className={styles.flipColon}>:</span>

              <div className={styles.flipUnit}>
                <div className={styles.flipCard}>
                  <span
                    key={`sec-${remainingSeconds}`}
                    className={styles.flipNumber}
                  >
                    {String(remainingSeconds).padStart(2, "0")}
                  </span>
                </div>
                <span className={styles.flipLabel}>{t.sec}</span>
              </div>
            </div>

            <div className={styles.timerButtons}>
              <button
                type="button"
                className={styles.primaryBtn}
                onClick={running ? () => setRunning(false) : startTimer}
              >
                {running ? t.pause : t.start}
              </button>

              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={resetTimer}
              >
                {t.reset}
              </button>
            </div>
          </div>
        </div>

        {celebrationModal}

        <p className={styles.note}>
          <strong>NOTE</strong> {t.note}
        </p>
      </section>

      {/* Đặt hàng / Giao tận nơi */}
      <section className={styles.orderSection} id="order">
        <span className={styles.orderBrand} aria-hidden="true">
          NIIMURA
        </span>
        <div className={styles.orderContent}>
          <span className={styles.eyebrow}>{t.orderTag}</span>
          <h2>{t.orderTitle}</h2>
          <p>{t.orderText}</p>
          <div className={styles.orderButtons}>
            <a
              href={UBER_EATS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.uberBtn}
            >
              {t.uber} <span aria-hidden="true">↗</span>
            </a>
            <a
              href={DEMAE_CAN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.demaeBtn}
            >
              {t.demae} <span aria-hidden="true">↗</span>
            </a>
          </div>
          <Link href={`/${currentLocale}`} className={styles.homeLink}>
            {t.home} →
          </Link>
        </div>
      </section>
    </main>
  );
}