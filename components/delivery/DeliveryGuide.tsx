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




const FRYING_TEXT: Record<
  Locale,
  {
    active: string[];
    idle: string[];
    aria: string;
  }
> = {
  ja: {
    active: [
      "じゅうじゅう…",
      "こんがり揚げています",
      "サクサクに仕上げています",
      "おいしさを閉じ込めています",
      "黄金色に変わってきました",
      "香ばしさが広がっています",
      "中までじっくり温めています",
      "もうすぐできあがり！",
      "おいしい瞬間まであと少し…",
    ],
    idle: [
      "とんかつ",
      "サクサクの幸せ",
      "おいしいひとときを",
      "にいむらの味",
    ],
    aria: "香ばしい衣にソースをかけた、とんかつ",
  },

  vi: {
    active: [
      "XÈO XÈO…",
      "ĐANG LÀM NÓNG…",
      "LỚP VỎ ĐANG GIÒN DẦN",
      "HƯƠNG THƠM ĐANG LAN TỎA",
      "GIỮ TRỌN VỊ NGON BÊN TRONG",
      "ĐANG LÀM NÓNG ĐỀU TỪNG LỚP",
      "VÀNG GIÒN THẬT HẤP DẪN",
      "CHỈ CÒN MỘT CHÚT NỮA!",
      "SẮP SẴN SÀNG THƯỞNG THỨC!",
    ],
    idle: [
      "TONKATSU NIIMURA",
      "GIÒN TAN TỪNG MIẾNG",
      "HƯƠNG VỊ NHẬT BẢN",
      "SẴN SÀNG THƯỞNG THỨC",
    ],
    aria: "Thịt heo chiên xù kiểu Nhật với lớp vỏ vàng giòn và sốt tonkatsu",
  },

  en: {
    active: [
      "SIZZLING…",
      "HEATING UP…",
      "GETTING EXTRA CRISPY",
      "GOLDEN AND DELICIOUS",
      "LOCKING IN THE FLAVOUR",
      "WARMING THROUGH GENTLY",
      "THAT PERFECT CRUNCH…",
      "ALMOST READY!",
      "JUST A LITTLE LONGER…",
    ],
    idle: [
      "TONKATSU NIIMURA",
      "CRISPY HAPPINESS",
      "A TASTE OF JAPAN",
      "READY TO ENJOY",
    ],
    aria: "Japanese breaded pork cutlet with crispy golden coating and tonkatsu sauce",
  },

  zh: {
    active: [
      "滋滋作响…",
      "正在加热…",
      "外皮越来越酥脆",
      "香气正在慢慢散发",
      "锁住满满的美味",
      "正在均匀加热",
      "金黄酥脆的美味",
      "马上就好啦！",
      "再等一小会儿…",
    ],
    idle: [
      "日式炸猪排",
      "酥脆每一口",
      "来自日本的美味",
      "准备享用美食",
    ],
    aria: "淋上日式炸猪排酱汁的金黄酥脆炸猪排",
  },

  ko: {
    active: [
      "지글지글…",
      "따뜻하게 데우는 중…",
      "바삭바삭하게 익어가요",
      "고소한 향이 퍼지고 있어요",
      "맛과 풍미를 가득 담는 중",
      "속까지 따뜻하게 데우고 있어요",
      "황금빛으로 맛있게!",
      "거의 다 완성됐어요!",
      "조금만 더 기다려 주세요…",
    ],
    idle: [
      "니이무라 돈카츠",
      "바삭바삭한 행복",
      "일본의 맛을 담아",
      "맛있게 즐길 준비 완료",
    ],
    aria: "바삭하게 튀긴 황금빛 돈카츠에 돈카츠 소스를 얹은 모습",
  },
};




function FryingTonkatsu({
  running,
  locale,
}: {
  running: boolean;
  locale: Locale;
}) {
  const text = FRYING_TEXT[locale] ?? FRYING_TEXT.ja;

  // Vị trí thông điệp đang hiển thị
  const [messageIndex, setMessageIndex] = useState(0);

  // Chọn danh sách theo trạng thái timer
  const messages = running ? text.active : text.idle;

  // Tự động thay đổi thông điệp
  useEffect(() => {
    setMessageIndex(0);

    const interval = window.setInterval(() => {
      setMessageIndex((previous) => (previous + 1) % messages.length);
    }, running ? 2400 : 3200);

    return () => window.clearInterval(interval);
  }, [running, locale]);

  const currentMessage = messages[messageIndex] ?? messages[0];

  return (
    <div
      className={`${styles.fryingScene} ${
        running ? styles.fryingActive : styles.fryingIdle
      }`}
      role="img"
      aria-label={text.aria}
    >

      {/* ÁNH SÁNG VÀ HƠI NÓNG */}
      <div className={styles.fryingGlow} />

      <div className={styles.heatWaves} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      {/* KHÓI / HƠI NÓNG BAY LÊN */}
      <div className={styles.steamLayer} aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => (
          <span
            key={i}
            style={
              {
                "--steam-index": i,
                "--steam-delay": `${i * 0.28}s`,
                "--steam-duration": `${2.5 + (i % 3) * 0.4}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* CHẢO VÀ TONKATSU */}
      <svg
        className={styles.fryingPan}
        viewBox="0 0 340 190"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="panMetal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#87919a" />
            <stop offset="25%" stopColor="#505b65" />
            <stop offset="70%" stopColor="#222a31" />
            <stop offset="100%" stopColor="#11171d" />
          </linearGradient>

          <linearGradient id="panInside" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#50545a" />
            <stop offset="45%" stopColor="#252a30" />
            <stop offset="100%" stopColor="#11171c" />
          </linearGradient>

          <linearGradient id="panHandle" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#76604a" />
            <stop offset="100%" stopColor="#241b16" />
          </linearGradient>

          
          {/* GOLDEN CRISPY PANKO */}
          <linearGradient id="tonkatsuCrust" x1="0" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stopColor="#ffbd62" />
            <stop offset="28%" stopColor="#f49a35" />
            <stop offset="60%" stopColor="#e78324" />
            <stop offset="85%" stopColor="#d56d1d" />
            <stop offset="100%" stopColor="#b95417" />
          </linearGradient>

          <linearGradient id="tonkatsuSide" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f8a541" />
            <stop offset="55%" stopColor="#e77d23" />
            <stop offset="100%" stopColor="#b94f16" />
          </linearGradient>

          <radialGradient id="tonkatsuHighlight" cx="40%" cy="20%" r="85%">
            <stop offset="0%" stopColor="#ffd18a" stopOpacity=".65" />
            <stop offset="55%" stopColor="#ffb34e" stopOpacity=".2" />
            <stop offset="100%" stopColor="#e87923" stopOpacity="0" />
          </radialGradient>

          {/* DARK TONKATSU SAUCE */}
          <linearGradient id="tonkatsuSauce" x1="0" y1="0" x2="0.15" y2="1">
            <stop offset="0%" stopColor="#91391f" />
            <stop offset="35%" stopColor="#722813" />
            <stop offset="70%" stopColor="#65200f" />
            <stop offset="100%" stopColor="#48170e" />
          </linearGradient>

          <linearGradient id="tonkatsuSauceHighlight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c46a4b" stopOpacity=".65" />
            <stop offset="100%" stopColor="#8b3821" stopOpacity="0" />
          </linearGradient>

          <filter id="cutletShadow" x="-30%" y="-40%" width="160%" height="190%">
            <feGaussianBlur stdDeviation="4" />
          </filter>

          <clipPath id="cutletClip">
            <path d="
              M43 91
              C37 82 40 68 49 59
              C52 48 64 41 77 44
              C84 30 99 28 111 35
              C123 23 140 26 151 34
              C164 23 181 29 190 37
              C202 28 220 35 226 44
              C241 43 253 54 252 66
              C266 74 268 90 259 101
              C258 116 246 125 232 121
              C221 134 204 132 192 126
              C177 138 160 133 148 127
              C132 138 116 133 105 126
              C90 136 73 128 67 119
              C53 121 43 108 43 91 Z
            " />
          </clipPath>


          <clipPath id="cutletClip">
            <path
              d="
                M69 91
                C64 79 72 64 84 57
                C91 46 105 43 119 45
                C132 34 149 40 159 42
                C174 35 192 43 199 54
                C216 59 224 73 218 87
                C224 101 210 115 194 117
                C182 127 163 123 150 126
                C132 133 115 125 103 122
                C85 122 69 109 69 91 Z
              "
            />
          </clipPath>
        </defs>

        {/* TAY CẦM */}
        <path
          d="M225 103 L313 126 Q325 130 320 140 L315 148 Q311 153 302 149 L218 123"
          fill="url(#panHandle)"
          stroke="#171513"
          strokeWidth="3"
        />
        <path
          d="M244 116 L305 133"
          stroke="#a18b72"
          strokeWidth="2"
          opacity=".35"
          strokeLinecap="round"
        />

        {/* BÓNG DƯỚI CHẢO */}
        <ellipse
          cx="148"
          cy="137"
          rx="116"
          ry="23"
          fill="#21170f"
          opacity=".2"
          filter="url(#cutletShadow)"
        />

        {/* THÂN CHẢO */}
        <path
          d="M27 91 Q31 145 148 151 Q263 151 269 91 L259 83 L38 83 Z"
          fill="url(#panMetal)"
          stroke="#171e25"
          strokeWidth="4"
        />

        <ellipse
          cx="148"
          cy="91"
          rx="122"
          ry="43"
          fill="url(#panInside)"
          stroke="#a0a8ad"
          strokeWidth="2.5"
        />

        <ellipse
          cx="148"
          cy="87"
          rx="111"
          ry="34"
          fill="#1d252b"
        />

        {/* DẦU NÓNG */}
        <ellipse
          cx="148"
          cy="91"
          rx="103"
          ry="29"
          fill="#d18a34"
          opacity=".18"
        />

        <path
          d="M58 89 Q85 70 112 78"
          stroke="#f9d99a"
          strokeWidth="2"
          opacity=".3"
          strokeLinecap="round"
        />

        {/* BÓNG ĐỔ CỦA MIẾNG THỊT */}
        <ellipse
          cx="148"
          cy="98"
          rx="83"
          ry="34"
          fill="#080b0d"
          opacity=".55"
          filter="url(#cutletShadow)"
        />

        
        {/* =================================================
            NIIMURA — GOLDEN TONKATSU WITH DARK SAUCE
        ================================================= */}

        <g className={styles.tonkatsuPiece}>

          {/* CRISPY GOLDEN BOTTOM EDGE */}
          <path
            d="
              M43 91
              C37 82 40 68 49 59
              C52 48 64 41 77 44
              C84 30 99 28 111 35
              C123 23 140 26 151 34
              C164 23 181 29 190 37
              C202 28 220 35 226 44
              C241 43 253 54 252 66
              C266 74 268 90 259 101
              C258 116 246 125 232 121
              C221 134 204 132 192 126
              C177 138 160 133 148 127
              C132 138 116 133 105 126
              C90 136 73 128 67 119
              C53 121 43 108 43 91 Z
            "
            fill="url(#tonkatsuSide)"
            stroke="#b65319"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* MAIN GOLDEN PANKO SURFACE */}
          <path
            d="
              M43 87
              C37 77 41 64 50 56
              C54 44 66 38 78 42
              C87 29 101 27 113 34
              C126 23 140 27 151 34
              C164 22 180 28 191 36
              C204 27 219 34 227 43
              C242 42 254 53 252 65
              C267 74 269 88 260 100
              C260 113 247 122 233 119
              C220 132 205 129 193 124
              C177 135 161 131 149 125
              C133 136 116 130 105 124
              C90 133 74 126 67 117
              C52 119 43 105 43 87 Z
            "
            fill="url(#tonkatsuCrust)"
            stroke="#d16a20"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* GOLDEN LIGHT */}
          <path
            d="
              M43 87
              C37 77 41 64 50 56
              C54 44 66 38 78 42
              C87 29 101 27 113 34
              C126 23 140 27 151 34
              C164 22 180 28 191 36
              C204 27 219 34 227 43
              C242 42 254 53 252 65
              C267 74 269 88 260 100
              C260 113 247 122 233 119
              C220 132 205 129 193 124
              C177 135 161 131 149 125
              C133 136 116 130 105 124
              C90 133 74 126 67 117
              C52 119 43 105 43 87 Z
            "
            fill="url(#tonkatsuHighlight)"
          />

          {/* PANKO CRUNCHY TEXTURE */}
          <g clipPath="url(#cutletClip)">

            {/* GOLDEN CRUMB TEXTURE */}
            {Array.from({ length: 100 }, (_, i) => {
              const x = 43 + ((i * 47) % 220);
              const y = 27 + ((i * 31) % 105);
              const size = 1.5 + (i % 5) * 0.6;

              return (
                <ellipse
                  key={i}
                  cx={x}
                  cy={y}
                  rx={size * 1.5}
                  ry={size * 0.8}
                  fill={
                    i % 5 === 0
                      ? "#ffe0a0"
                      : i % 3 === 0
                        ? "#a94b18"
                        : "#ffbd61"
                  }
                  opacity={0.35 + (i % 4) * 0.12}
                  transform={`rotate(${i * 37} ${x} ${y})`}
                />
              );
            })}

            {/* LARGE CRISPY PANKO FLAKES */}
            <g
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                d="
                  M76 37 Q82 46 88 57
                  M126 27 Q134 42 141 54
                  M184 29 Q192 43 200 56
                  M224 43 Q233 55 239 66
                  M107 105 Q116 115 119 127
                  M160 105 Q169 119 168 130
                  M211 100 Q220 111 220 123
                "
                stroke="#ffe5bb"
                strokeWidth="5"
                opacity=".8"
              />

              <path
                d="
                  M78 37 Q85 47 91 57
                  M128 28 Q137 42 144 53
                  M186 30 Q195 43 202 56
                  M108 105 Q116 115 120 126
                  M162 106 Q170 119 169 130
                "
                stroke="#fff2d6"
                strokeWidth="2"
                opacity=".85"
              />
            </g>

            {/* SMALL CRISPY BROWN DETAILS */}
            <g
              fill="none"
              stroke="#a94f1c"
              strokeWidth="3"
              strokeLinecap="round"
              opacity=".5"
            >
              <path d="M61 75 Q70 81 78 77" />
              <path d="M104 45 Q112 50 119 47" />
              <path d="M146 64 Q157 70 165 65" />
              <path d="M196 49 Q204 55 212 51" />
              <path d="M231 87 Q239 93 246 87" />
              <path d="M82 105 Q91 111 98 107" />
              <path d="M180 113 Q189 119 198 114" />
              <path d="M119 85 Q127 90 134 86" />
            </g>

            {/* GOLDEN CRUNCHY HIGHLIGHTS */}
            <g
              fill="none"
              stroke="#ffdb98"
              strokeWidth="3"
              strokeLinecap="round"
              opacity=".7"
            >
              <path d="M60 61 Q67 54 76 56" />
              <path d="M103 36 Q112 32 119 39" />
              <path d="M153 43 Q161 35 171 40" />
              <path d="M209 42 Q218 43 222 51" />
              <path d="M239 72 Q245 77 244 82" />
            </g>

          </g>

          {/* =========================================
              SIGNATURE TONKATSU SAUCE
              Wavy dark brown sauce across the cutlet
          ========================================= */}

          <path
            d="
              M48 83
              C60 79 67 93 79 86
              C91 79 95 66 110 67
              C125 67 133 79 146 76
              C159 74 163 54 180 53
              C196 51 205 65 218 65
              C231 65 239 57 250 68
              C260 77 260 89 251 94
              C241 100 233 91 223 94
              C209 98 202 112 188 109
              C173 106 168 94 155 98
              C139 102 136 115 120 113
              C106 111 99 102 86 108
              C71 115 57 122 46 111
              C36 101 38 89 48 83 Z
            "
            fill="url(#tonkatsuSauce)"
            stroke="#652512"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* SAUCE GLOSS */}
          <path
            d="
              M61 88
              C76 96 89 84 101 76
              C113 68 123 72 134 77
              C148 83 158 69 172 62
              C185 55 196 63 204 69
            "
            fill="none"
            stroke="#c46b4b"
            strokeWidth="4"
            strokeLinecap="round"
            opacity=".55"
          />

          {/* SMALL SAUCE HIGHLIGHTS */}
          <g
            fill="none"
            stroke="#d58a6a"
            strokeWidth="3"
            strokeLinecap="round"
            opacity=".55"
          >
            <path d="M75 91 Q83 94 89 89" />
            <path d="M146 89 Q158 94 166 87" />
            <path d="M213 82 Q222 85 229 79" />
          </g>

        </g>


        {/* BỌT DẦU */}
        <g className={styles.oilBubbles}>
          <circle cx="45" cy="83" r="3.5" />
          <circle cx="57" cy="106" r="2.8" />
          <circle cx="75" cy="119" r="2.2" />
          <circle cx="221" cy="83" r="3.5" />
          <circle cx="236" cy="102" r="2.8" />
          <circle cx="202" cy="126" r="2.4" />
          <circle cx="109" cy="130" r="2" />
          <circle cx="175" cy="132" r="2.5" />
        </g>

        {/* VIỀN KIM LOẠI PHÍA TRƯỚC */}
        <path
          d="M30 99 Q48 143 148 145 Q242 145 265 100"
          stroke="#d1d5d8"
          strokeWidth="2.5"
          opacity=".4"
          strokeLinecap="round"
        />
      </svg>

     
      {/* ANIMATED COOKING STATUS */}
      <div
        className={`${styles.fryingStatus} ${
          running ? styles.fryingStatusRunning : styles.fryingStatusWaiting
        }`}
        aria-hidden="true"
      >
        <span className={styles.fryingStatusDot} />

        <span
          key={`${locale}-${running ? "active" : "idle"}-${messageIndex}`}
          className={styles.fryingStatusText}
        >
          {currentMessage}
        </span>
      </div>

    </div>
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
            {/* TONKATSU COOKING ANIMATION */}
            <FryingTonkatsu
              running={running}
              locale={currentLocale}
            />

            {/* COUNTDOWN */}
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