import React from "react";
import { useState, useMemo } from "react";

// ── SVG Illustrations ─────────────────────────────────────────
const Illustrations = {
  intro: (
    <svg
      viewBox="0 0 320 200"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E3356" />
          <stop offset="100%" stopColor="#3A6BA0" />
        </linearGradient>
        <linearGradient id="floorG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c8dce8" />
          <stop offset="100%" stopColor="#a8c4d8" />
        </linearGradient>
      </defs>
      {/* Background */}
      <rect width="320" height="200" fill="url(#skyG)" />
      {/* Floor */}
      <rect y="150" width="320" height="50" fill="url(#floorG)" />
      {/* House silhouette */}
      <polygon points="80,80 140,40 200,80" fill="#162a45" />
      <rect x="90" y="80" width="100" height="70" fill="#1a3050" />
      <rect x="120" y="100" width="25" height="50" fill="#2a4a70" rx="2" />
      {/* Window light */}
      <rect
        x="92"
        y="88"
        width="18"
        height="14"
        fill="#C09000"
        opacity="0.8"
        rx="2"
      />
      <rect
        x="150"
        y="88"
        width="18"
        height="14"
        fill="#C09000"
        opacity="0.8"
        rx="2"
      />
      {/* Flag */}
      <line
        x1="200"
        y1="50"
        x2="200"
        y2="90"
        stroke="#8AAACE"
        strokeWidth="2"
      />
      <rect x="200" y="50" width="18" height="12" fill="#C09000" />
      {/* Stars */}
      {[
        [30, 25],
        [60, 18],
        [270, 22],
        [290, 35],
        [240, 15],
        [50, 45],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="1.5" fill="white" opacity="0.7" />
      ))}
      {/* Person silhouette */}
      <circle cx="245" cy="118" r="12" fill="#2C5282" />
      <rect x="234" y="130" width="22" height="28" fill="#2C5282" rx="3" />
      {/* Phone glow */}
      <rect
        x="238"
        y="134"
        width="14"
        height="20"
        fill="#EEF4FB"
        rx="2"
        opacity="0.9"
      />
      <rect
        x="240"
        y="136"
        width="10"
        height="14"
        fill="#3A6BA0"
        rx="1"
        opacity="0.7"
      />
      {/* Dog tag */}
      <ellipse
        cx="245"
        cy="145"
        rx="4"
        ry="5"
        fill="none"
        stroke="#C09000"
        strokeWidth="1.5"
      />
      {/* Ground shadow */}
      <ellipse cx="245" cy="159" rx="14" ry="4" fill="rgba(0,0,0,0.15)" />
      {/* Stars accent */}
      <text x="15" y="175" fontSize="9" fill="#C09000" opacity="0.6">
        ★ ★ ★
      </text>
      <text x="260" y="175" fontSize="9" fill="#C09000" opacity="0.6">
        ★ ★ ★
      </text>
    </svg>
  ),

  day1: (
    <svg
      viewBox="0 0 320 200"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="d1bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8f0f8" />
          <stop offset="100%" stopColor="#c8dce8" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill="url(#d1bg)" />
      {/* TV screen on wall */}
      <rect x="10" y="30" width="130" height="85" fill="#1a1a2e" rx="6" />
      <rect x="16" y="36" width="118" height="67" fill="#162040" rx="3" />
      {/* News ticker */}
      <rect x="16" y="88" width="118" height="15" fill="#C09000" />
      <text x="20" y="98" fontSize="6.5" fill="white" fontFamily="sans-serif">
        BREAKING NEWS: SCHOOLS CLOSED
      </text>
      {/* News anchor */}
      <rect
        x="40"
        y="42"
        width="70"
        height="44"
        fill="#1E3356"
        rx="2"
        opacity="0.5"
      />
      <circle cx="75" cy="56" r="10" fill="#d4956a" />
      <rect x="60" y="66" width="30" height="18" fill="#2a4570" rx="2" />
      {/* TV stand */}
      <rect x="68" y="115" width="8" height="12" fill="#888" rx="2" />
      <rect x="58" y="127" width="28" height="4" fill="#888" rx="2" />
      {/* Sarah - sitting calmly */}
      <ellipse cx="240" cy="155" rx="35" ry="10" fill="rgba(0,0,0,0.08)" />
      <circle cx="240" cy="110" r="18" fill="#d4956a" />
      {/* Hair */}
      <path
        d="M222,108 Q230,90 240,92 Q250,90 258,108"
        fill="#6B3A2A"
        stroke="none"
      />
      <ellipse cx="240" cy="94" rx="19" ry="12" fill="#6B3A2A" />
      {/* Body */}
      <rect x="220" y="127" width="40" height="38" fill="#2C5282" rx="8" />
      {/* Arms */}
      <rect x="205" y="128" width="18" height="10" fill="#d4956a" rx="5" />
      <rect x="257" y="128" width="18" height="10" fill="#d4956a" rx="5" />
      {/* Phone in hand */}
      <rect x="258" y="130" width="12" height="18" fill="#1a1a2e" rx="2" />
      <rect x="260" y="132" width="8" height="12" fill="#3A6BA0" rx="1" />
      {/* Calm face */}
      <circle cx="234" cy="113" r="2.5" fill="#4a2a1a" />
      <circle cx="246" cy="113" r="2.5" fill="#4a2a1a" />
      <path
        d="M234,120 Q240,125 246,120"
        stroke="#4a2a1a"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Speech bubble */}
      <rect
        x="160"
        y="55"
        width="145"
        height="40"
        fill="white"
        rx="10"
        opacity="0.95"
      />
      <polygon points="210,95 220,95 215,105" fill="white" opacity="0.95" />
      <text
        x="168"
        y="72"
        fontSize="8.5"
        fill="#1E3356"
        fontFamily="sans-serif"
        fontWeight="bold"
      >
        "Feels like deployment prep.
      </text>
      <text
        x="168"
        y="85"
        fontSize="8.5"
        fill="#1E3356"
        fontFamily="sans-serif"
      >
        I've done this before." 💪
      </text>
    </svg>
  ),

  day3: (
    <svg
      viewBox="0 0 320 200"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="d3bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f0f4f8" />
          <stop offset="100%" stopColor="#dde8f0" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill="url(#d3bg)" />
      {/* Couch */}
      <rect x="30" y="130" width="260" height="55" fill="#8B9DC3" rx="10" />
      <rect x="30" y="120" width="50" height="65" fill="#6B7DA3" rx="8" />
      <rect x="240" y="120" width="50" height="65" fill="#6B7DA3" rx="8" />
      <rect x="35" y="130" width="250" height="20" fill="#7A8DB3" rx="6" />
      {/* Sarah on couch */}
      <ellipse cx="160" cy="160" rx="40" ry="8" fill="rgba(0,0,0,0.07)" />
      <circle cx="160" cy="110" r="18" fill="#d4956a" />
      <ellipse cx="160" cy="96" rx="19" ry="12" fill="#6B3A2A" />
      <path d="M141,108 Q148,88 160,90 Q172,88 179,108" fill="#6B3A2A" />
      <rect x="140" y="127" width="40" height="35" fill="#C09000" rx="7" />
      <rect x="123" y="128" width="20" height="8" fill="#d4956a" rx="4" />
      {/* Phone - large, glowing */}
      <rect x="128" y="120" width="30" height="48" fill="#1a1a2e" rx="5" />
      <rect x="130" y="123" width="26" height="40" fill="#EEF4FB" rx="3" />
      {/* Facebook-style feed */}
      <rect x="130" y="123" width="26" height="8" fill="#3A6BA0" rx="3" />
      <text x="132" y="129" fontSize="5" fill="white" fontFamily="sans-serif">
        MilSpouse Group
      </text>
      {/* Meme post */}
      <rect x="131" y="132" width="24" height="18" fill="#FEF6E4" rx="2" />
      <text x="133" y="139" fontSize="5" fill="#6B4A00" fontFamily="sans-serif">
        😂 CIVILIANS
      </text>
      <text
        x="133"
        y="145"
        fontSize="4.5"
        fill="#6B4A00"
        fontFamily="sans-serif"
      >
        discovering
      </text>
      <text
        x="133"
        y="150"
        fontSize="4.5"
        fill="#6B4A00"
        fontFamily="sans-serif"
      >
        food prep lol
      </text>
      {/* Laughing face */}
      <circle cx="154" cy="113" r="2.5" fill="#4a2a1a" />
      <circle cx="166" cy="113" r="2.5" fill="#4a2a1a" />
      <path
        d="M152,119 Q160,126 168,119"
        stroke="#4a2a1a"
        strokeWidth="2"
        fill="none"
      />
      {/* Floating meme emoji */}
      <text x="220" y="80" fontSize="28" opacity="0.7">
        😂
      </text>
      <text x="260" y="110" fontSize="20" opacity="0.5">
        🎖️
      </text>
      <text x="190" y="60" fontSize="18" opacity="0.6">
        📱
      </text>
      {/* Caption */}
      <rect
        x="60"
        y="40"
        width="180"
        height="32"
        fill="white"
        rx="8"
        opacity="0.9"
      />
      <text
        x="70"
        y="53"
        fontSize="8"
        fill="#1E3356"
        fontFamily="sans-serif"
        fontWeight="bold"
      >
        #MilSpouseStrong 💪
      </text>
      <text x="70" y="65" fontSize="7.5" fill="#555" fontFamily="sans-serif">
        Welcome to our world, civilians 😄
      </text>
    </svg>
  ),

  day6: (
    <svg
      viewBox="0 0 320 200"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="d6bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f5f0e8" />
          <stop offset="100%" stopColor="#e8ddd0" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill="url(#d6bg)" />
      {/* Kitchen counter */}
      <rect x="0" y="155" width="320" height="45" fill="#C8B89A" />
      <rect x="0" y="150" width="320" height="8" fill="#A89070" />
      {/* Sarah - standing, phone to ear */}
      <ellipse cx="240" cy="168" rx="28" ry="7" fill="rgba(0,0,0,0.1)" />
      <circle cx="240" cy="100" r="18" fill="#d4956a" />
      <ellipse cx="240" cy="86" rx="19" ry="12" fill="#4a2a1a" />
      <path d="M221,98 Q228,78 240,80 Q252,78 259,98" fill="#4a2a1a" />
      <rect x="220" y="117" width="40" height="42" fill="#3A6BA0" rx="8" />
      {/* Phone at ear */}
      <rect x="256" y="94" width="14" height="22" fill="#1a1a2e" rx="3" />
      <rect x="222" y="117" width="18" height="10" fill="#d4956a" rx="5" />
      {/* Determined face */}
      <circle cx="234" cy="103" r="2.5" fill="#2a1a0a" />
      <circle cx="246" cy="103" r="2.5" fill="#2a1a0a" />
      <line
        x1="232"
        y1="99"
        x2="236"
        y2="100"
        stroke="#2a1a0a"
        strokeWidth="1.2"
      />
      <line
        x1="244"
        y1="99"
        x2="248"
        y2="100"
        stroke="#2a1a0a"
        strokeWidth="1.2"
      />
      <path
        d="M234,110 Q240,113 246,110"
        stroke="#2a1a0a"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Speech burst */}
      <polygon points="170,70 190,78 182,85" fill="#C09000" />
      <rect x="40" y="40" width="175" height="55" fill="#C09000" rx="10" />
      <text
        x="50"
        y="58"
        fontSize="8.5"
        fill="white"
        fontFamily="sans-serif"
        fontWeight="bold"
      >
        "Embrace the suck."
      </text>
      <text x="50" y="72" fontSize="7.5" fill="white" fontFamily="sans-serif">
        You can't control it.
      </text>
      <text x="50" y="84" fontSize="7.5" fill="white" fontFamily="sans-serif">
        You find a way through. 💪
      </text>
      {/* Sister (distressed) on other end - tiny */}
      <circle cx="55" cy="140" r="10" fill="#c08060" opacity="0.6" />
      <text x="42" y="165" fontSize="7" fill="#888" fontFamily="sans-serif">
        Sister (crying 😢)
      </text>
      {/* Signal waves */}
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M${268 + i * 6},88 Q${272 + i * 6},80 ${268 + i * 6},72`}
          fill="none"
          stroke="#3A6BA0"
          strokeWidth="1.5"
          opacity={0.8 - i * 0.2}
        />
      ))}
    </svg>
  ),

  day10: (
    <svg
      viewBox="0 0 320 200"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="d10bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8f2e8" />
          <stop offset="100%" stopColor="#d0e4d8" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill="url(#d10bg)" />
      {/* Desk */}
      <rect x="20" y="148" width="280" height="12" fill="#A08060" rx="4" />
      <rect x="35" y="160" width="12" height="40" fill="#907050" rx="2" />
      <rect x="273" y="160" width="12" height="40" fill="#907050" rx="2" />
      {/* Notebook */}
      <rect
        x="60"
        y="90"
        width="120"
        height="60"
        fill="#FFF8F0"
        rx="4"
        stroke="#C09000"
        strokeWidth="1.5"
      />
      <rect x="60" y="90" width="10" height="60" fill="#C09000" rx="2" />
      {/* Spiral */}
      {[0, 1, 2, 3, 4].map((i) => (
        <circle
          key={i}
          cx="65"
          cy={100 + i * 11}
          r="3"
          fill="none"
          stroke="#8B6914"
          strokeWidth="1.2"
        />
      ))}
      {/* Title line */}
      <line
        x1="78"
        y1="102"
        x2="172"
        y2="102"
        stroke="#C09000"
        strokeWidth="2"
      />
      <text
        x="80"
        y="100"
        fontSize="7"
        fill="#6B4A00"
        fontFamily="sans-serif"
        fontWeight="bold"
      >
        ⚠️ GUIDE, NOT A PLAN
      </text>
      {/* Schedule lines */}
      {[
        "Mon: flex + outdoor time",
        "Tue: adjust as needed",
        "Wed: something > nothing",
        "Thu: Plan B always ready",
        "★ adapt daily ★",
      ].map((txt, i) => (
        <g key={i}>
          <line
            x1="78"
            y1={112 + i * 9}
            x2="172"
            y2={112 + i * 9}
            stroke="#ddd"
            strokeWidth="0.8"
          />
          <text
            x="80"
            y={110 + i * 9}
            fontSize="6"
            fill={i === 4 ? "#C09000" : "#555"}
            fontFamily="sans-serif"
          >
            {txt}
          </text>
        </g>
      ))}
      {/* Pencil */}
      <rect
        x="178"
        y="85"
        width="8"
        height="45"
        fill="#FFEB3B"
        rx="2"
        transform="rotate(15 182 108)"
      />
      <polygon
        points="178,128 186,128 182,140"
        fill="#d4956a"
        transform="rotate(15 182 134)"
      />
      <rect
        x="178"
        y="85"
        width="8"
        height="8"
        fill="#ff9999"
        rx="1"
        transform="rotate(15 182 89)"
      />
      {/* Sarah - focused, writing */}
      <ellipse cx="240" cy="165" rx="28" ry="7" fill="rgba(0,0,0,0.08)" />
      <circle cx="240" cy="108" r="17" fill="#d4956a" />
      <ellipse cx="240" cy="95" rx="18" ry="11" fill="#6B3A2A" />
      <rect x="222" y="124" width="36" height="35" fill="#175733" rx="7" />
      <rect x="205" y="126" width="20" height="9" fill="#d4956a" rx="4" />
      {/* Leaning forward */}
      <circle cx="234" cy="111" r="2" fill="#2a1a0a" />
      <circle cx="245" cy="111" r="2" fill="#2a1a0a" />
      <path
        d="M235,117 Q240,120 245,117"
        stroke="#2a1a0a"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Coffee mug */}
      <rect
        x="198"
        y="130"
        width="18"
        height="20"
        fill="white"
        rx="3"
        stroke="#C09000"
        strokeWidth="1.2"
      />
      <path
        d="M216,137 Q222,137 222,143 Q222,149 216,149"
        fill="none"
        stroke="#C09000"
        strokeWidth="1.2"
      />
      <text x="200" y="145" fontSize="8">
        ☕
      </text>
    </svg>
  ),

  day14: (
    <svg
      viewBox="0 0 320 200"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="d14bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8eef8" />
          <stop offset="100%" stopColor="#d0daea" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill="url(#d14bg)" />
      {/* Laptop / tablet */}
      <rect x="60" y="80" width="200" height="130" fill="#888" rx="4" />
      <rect x="62" y="82" width="196" height="126" fill="#1a1a2e" rx="3" />
      <rect x="20" y="175" width="280" height="12" fill="#777" rx="2" />
      <rect x="120" y="174" width="80" height="6" fill="#666" rx="2" />
      {/* Video call interface */}
      <rect x="62" y="82" width="196" height="126" fill="#0d1b2a" rx="3" />
      {/* Husband's video */}
      <rect x="68" y="88" width="110" height="80" fill="#1E3356" rx="4" />
      <circle cx="123" cy="115" r="15" fill="#8B6544" />
      <ellipse cx="123" cy="104" rx="16" ry="10" fill="#5a3520" />
      <rect x="107" y="130" width="32" height="35" fill="#2a4570" rx="5" />
      {/* Uniform patch suggestion */}
      <rect
        x="108"
        y="133"
        width="10"
        height="8"
        fill="#C09000"
        rx="1"
        opacity="0.6"
      />
      {/* Husband smile */}
      <circle cx="117" cy="118" r="2" fill="#2a1a0a" />
      <circle cx="129" cy="118" r="2" fill="#2a1a0a" />
      <path
        d="M117,124 Q123,128 129,124"
        stroke="#2a1a0a"
        strokeWidth="1.5"
        fill="none"
      />
      {/* "Him" label */}
      <rect
        x="68"
        y="88"
        width="40"
        height="12"
        fill="rgba(192,144,0,0.8)"
        rx="2"
      />
      <text
        x="70"
        y="97"
        fontSize="7"
        fill="white"
        fontFamily="sans-serif"
        fontWeight="bold"
      >
        🪖 David
      </text>
      {/* Sarah's thumbnail */}
      <rect x="190" y="150" width="62" height="52" fill="#2C5282" rx="4" />
      <circle cx="221" cy="165" r="10" fill="#d4956a" />
      <ellipse cx="221" cy="158" rx="11" ry="7" fill="#6B3A2A" />
      <rect x="210" y="175" width="22" height="24" fill="#3A6BA0" rx="4" />
      <circle cx="215" cy="167" r="1.5" fill="#2a1a0a" />
      <circle cx="227" cy="167" r="1.5" fill="#2a1a0a" />
      <path
        d="M215,172 Q221,175 227,172"
        stroke="#2a1a0a"
        strokeWidth="1.2"
        fill="none"
      />
      <rect
        x="190"
        y="150"
        width="30"
        height="10"
        fill="rgba(58,107,160,0.8)"
        rx="2"
      />
      <text x="192" y="158" fontSize="6" fill="white" fontFamily="sans-serif">
        You (Sarah)
      </text>
      {/* No-complaint rule banner */}
      <rect
        x="68"
        y="170"
        width="114"
        height="34"
        fill="rgba(30,51,86,0.85)"
        rx="3"
      />
      <text
        x="75"
        y="183"
        fontSize="7"
        fill="#C09000"
        fontFamily="sans-serif"
        fontWeight="bold"
      >
        📵 No-complaint rule
      </text>
      <text
        x="75"
        y="195"
        fontSize="6.5"
        fill="#8AAACE"
        fontFamily="sans-serif"
      >
        Facts only · Solutions only
      </text>
      {/* Signal bars */}
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={255 + i * 7}
          y={90 + (3 - i) * 5}
          width="5"
          height={8 + i * 5}
          fill={i > 1 ? "#4CAF50" : "#aaa"}
          rx="1"
        />
      ))}
    </svg>
  ),

  day21: (
    <svg
      viewBox="0 0 320 200"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="d21sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF9F6B" />
          <stop offset="50%" stopColor="#FFB347" />
          <stop offset="100%" stopColor="#FFD580" />
        </linearGradient>
        <linearGradient id="d21floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c8d8b0" />
          <stop offset="100%" stopColor="#a8c090" />
        </linearGradient>
        <radialGradient id="sunG" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#FFFF99" />
          <stop offset="100%" stopColor="#FFB347" />
        </radialGradient>
      </defs>
      {/* Morning sky */}
      <rect width="320" height="200" fill="url(#d21sky)" />
      {/* Floor / grass */}
      <rect y="155" width="320" height="45" fill="url(#d21floor)" />
      {/* Sun */}
      <circle cx="280" cy="50" r="28" fill="url(#sunG)" opacity="0.9" />
      {/* Sun rays */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <line
          key={i}
          x1={280 + 35 * Math.cos((angle * Math.PI) / 180)}
          y1={50 + 35 * Math.sin((angle * Math.PI) / 180)}
          x2={280 + 48 * Math.cos((angle * Math.PI) / 180)}
          y2={50 + 48 * Math.sin((angle * Math.PI) / 180)}
          stroke="#FFD580"
          strokeWidth="2.5"
          opacity="0.7"
        />
      ))}
      {/* Window frame */}
      <rect
        x="5"
        y="20"
        width="120"
        height="140"
        fill="white"
        rx="4"
        opacity="0.25"
      />
      <line
        x1="65"
        y1="20"
        x2="65"
        y2="160"
        stroke="white"
        strokeWidth="3"
        opacity="0.4"
      />
      <line
        x1="5"
        y1="90"
        x2="125"
        y2="90"
        stroke="white"
        strokeWidth="3"
        opacity="0.4"
      />
      {/* Journal on table */}
      <rect x="30" y="125" width="170" height="10" fill="#A08060" rx="3" />
      <rect
        x="35"
        y="95"
        width="110"
        height="32"
        fill="#FFF8F0"
        rx="3"
        stroke="#C09000"
        strokeWidth="1.5"
        transform="rotate(-3 90 111)"
      />
      <rect
        x="35"
        y="95"
        width="8"
        height="32"
        fill="#C09000"
        rx="2"
        transform="rotate(-3 39 111)"
      />
      {/* Journal text */}
      <text
        x="50"
        y="108"
        fontSize="6.5"
        fill="#6B4A00"
        fontFamily="sans-serif"
        transform="rotate(-3 90 108)"
      >
        ✦ Grateful for:
      </text>
      <text
        x="50"
        y="117"
        fontSize="6"
        fill="#888"
        fontFamily="sans-serif"
        transform="rotate(-3 90 117)"
      >
        – his job is secure
      </text>
      <text
        x="50"
        y="125"
        fontSize="6"
        fill="#888"
        fontFamily="sans-serif"
        transform="rotate(-3 90 125)"
      >
        – I've done hard things
      </text>
      {/* Sarah - relaxed, morning light */}
      <ellipse cx="230" cy="168" rx="30" ry="8" fill="rgba(0,0,0,0.1)" />
      <circle cx="230" cy="105" r="19" fill="#d4956a" />
      <ellipse cx="230" cy="92" rx="20" ry="13" fill="#6B3A2A" />
      <path d="M210,105 Q218,84 230,86 Q242,84 250,105" fill="#6B3A2A" />
      {/* Morning robe / cozy clothes */}
      <rect x="210" y="123" width="40" height="42" fill="#E8C5A0" rx="9" />
      <path
        d="M210,123 Q215,135 225,130"
        stroke="#C8A080"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Peaceful face */}
      <circle cx="223" cy="109" r="2.5" fill="#2a1a0a" />
      <circle cx="237" cy="109" r="2.5" fill="#2a1a0a" />
      {/* Soft smile */}
      <path
        d="M222,116 Q230,122 238,116"
        stroke="#2a1a0a"
        strokeWidth="1.8"
        fill="none"
      />
      {/* Mug */}
      <rect
        x="258"
        y="120"
        width="22"
        height="26"
        fill="white"
        rx="4"
        stroke="#C09000"
        strokeWidth="1.2"
      />
      <path
        d="M280,127 Q288,127 288,133 Q288,139 280,139"
        fill="none"
        stroke="#C09000"
        strokeWidth="1.2"
      />
      {/* Steam */}
      <path
        d="M264,118 Q266,112 264,106"
        stroke="#ccc"
        strokeWidth="1.5"
        fill="none"
        opacity="0.7"
      />
      <path
        d="M270,118 Q272,110 270,102"
        stroke="#ccc"
        strokeWidth="1.5"
        fill="none"
        opacity="0.5"
      />
      <text x="261" y="137" fontSize="9">
        ☕
      </text>
      {/* Floating gratitude words */}
      <text
        x="140"
        y="45"
        fontSize="9"
        fill="white"
        opacity="0.7"
        fontFamily="sans-serif"
      >
        grateful ✦
      </text>
      <text
        x="160"
        y="65"
        fontSize="8"
        fill="white"
        opacity="0.5"
        fontFamily="sans-serif"
      >
        present ✦
      </text>
      <text
        x="125"
        y="78"
        fontSize="8"
        fill="white"
        opacity="0.4"
        fontFamily="sans-serif"
      >
        enough ✦
      </text>
    </svg>
  ),
};

// ── Scenarios ────────────────────────────────────────────────
const scenarios = [
  {
    day: "Day 1",
    date: "March 13, 2020",
    illus: "day1",
    scene:
      'Schools just closed. Sarah\'s neighbor texts her in a panic: "I have NO idea how to handle this. How are you so calm??"',
    quote:
      '"Honestly? This feels like deployment prep. I\'ve been through weeks alone with the kids, no routine, no certainty. COVID is just… a different kind of deployment."',
    answer: "Crafting Normalcy",
    explanation:
      'Sarah reframes COVID through her deployment experience—discursively "talking normalcy into being" by mapping a new crisis onto a familiar one.',
    paperQuote:
      '"It\'s kind of like a deployment, you get used to the uncertainty."',
  },
  {
    day: "Day 3",
    date: "March 15, 2020",
    illus: "day3",
    scene:
      "Sarah scrolls Facebook. Civilians are posting anxious memes about toilet paper shortages. She finds her military spouse group and shares a post:",
    quote:
      '"Civilians discovering 30-day food supply prep 😂 Babe, I\'ve been doing this since 2012. Welcome to our world. #MilSpouseStrong"',
    answer: "Affirming Identity Anchors",
    explanation:
      "Sarah uses military identity markers—hashtags, in-group humor, 'us vs. them' framing—to reinforce her sense of belonging and capability as a mil-spouse.",
    paperQuote:
      '"Being a military spouse, we are already trained… civilians are just now catching up."',
  },
  {
    day: "Day 6",
    date: "March 18, 2020",
    illus: "day6",
    scene:
      "Her sister calls, overwhelmed and crying about the uncertainty. Sarah listens, then shares the philosophy she lives by:",
    quote:
      "\"There's a saying in the military—'embrace the suck.' You can't control what's happening. Complaining won't change it. You find a way through, not around.\"",
    answer: "Putting Alternative Logics to Work",
    explanation:
      'Sarah invokes a military mantra to actively reframe uncertainty—replacing civilian anxiety with an "alternative logic" learned through deployment culture.',
    paperQuote: '"Embrace the suck… it means you have to be able to adapt."',
  },
  {
    day: "Day 10",
    date: "March 22, 2020",
    illus: "day10",
    scene:
      "Everything is still unpredictable. Sarah sits down with a notebook. She writes a loose weekly schedule—meals, schoolwork, outdoor time—but adds a note at the top:",
    quote:
      '"This is a GUIDE not a PLAN. We adjust daily. The only rule: something is better than nothing."',
    answer: "Foregrounding Productive Action",
    explanation:
      'Sarah creates a flexible "no-plan plan"—channeling disruption into productive action through contingency planning rather than rigid routines.',
    paperQuote:
      '"I just kind of go with the flow, but I also have a plan B, C, D, and E."',
  },
  {
    day: "Day 14",
    date: "March 26, 2020",
    illus: "day14",
    scene:
      "Sarah and her husband video-call that night. Early on, they'd made a quiet agreement—never spiral together about general pandemic anxiety. Only facts and specific problems.",
    quote:
      "\"We don't spiral together. If it's not something we can fix, we don't spend our call on it. It's how we survived deployment, and it works now too.\"",
    answer: "Maintaining Networks",
    explanation:
      "Sarah practices intentional, strategic communication—including deliberate topic avoidance—to preserve relational stability and maintain her support network.",
    paperQuote:
      '"We don\'t complain to each other about the pandemic… we just talk about the good things."',
  },
  {
    day: "Day 21",
    date: "April 2, 2020",
    illus: "day21",
    scene:
      "Three weeks in. Sarah writes in her journal before the kids wake up. She's tired—but she writes:",
    quote:
      "\"At least his job is secure. At least we have food. At least I've done hard things before. I'm not going to waste today being scared about tomorrow.\"",
    answer: "Downplaying Negative Feelings",
    explanation:
      "Sarah actively generates positive emotions by focusing on gratitude and security—consciously downplaying fear to sustain resilience. This is the 6th CTR process, newly identified by this study.",
    paperQuote:
      '"I just try to stay positive… focus on what we have, not what we don\'t."',
    isNew: true,
  },
];

const allMechanisms = [
  "Crafting Normalcy",
  "Affirming Identity Anchors",
  "Putting Alternative Logics to Work",
  "Foregrounding Productive Action",
  "Maintaining Networks",
  "Downplaying Negative Feelings",
];

const mechanismColors = {
  "Crafting Normalcy": { bg: "#EEF4FB", border: "#3A6BA0", text: "#1E3356" },
  "Affirming Identity Anchors": {
    bg: "#EBF7EF",
    border: "#175733",
    text: "#0F3D22",
  },
  "Putting Alternative Logics to Work": {
    bg: "#FEF6E4",
    border: "#C09000",
    text: "#6B4A00",
  },
  "Foregrounding Productive Action": {
    bg: "#F0ECF9",
    border: "#7B4FA6",
    text: "#4A1E7A",
  },
  "Maintaining Networks": { bg: "#FEEEE8", border: "#C0472A", text: "#7A1A16" },
  "Downplaying Negative Feelings": {
    bg: "#E8F7F9",
    border: "#1A7A8A",
    text: "#0D4A55",
  },
};

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ── Intro Screen ─────────────────────────────────────────────
function IntroScreen({ onStart }) {
  return (
    <div style={S.page}>
      <div style={S.header}>
        <div style={S.headerInner}>
          <div style={S.headerTitle}>Sarah's COVID Week</div>
          <div style={S.headerSub}>
            CTR Resilience Mechanisms · Fanari et al. (2023)
          </div>
        </div>
        <div style={S.progressWrap}>
          <div style={{ ...S.progressBar, width: "0%" }} />
        </div>
      </div>
      <div style={S.card}>
        {/* Illustration */}
        <div style={{ ...S.illusBox, height: 240 }}>{Illustrations.intro}</div>

        <div style={{ padding: "20px 4px 4px" }}>
          <div style={S.introTag}>Meet Sarah</div>
          <h2 style={S.introName}>A U.S. Military Spouse</h2>

          <div style={S.introFactGrid}>
            {[
              ["🪖", "Married to", "an active-duty soldier"],
              ["👶", "Mom of", "two young children"],
              ["📍", "Location", "Fort Bragg, NC"],
              ["📅", "Timeline", "March–April 2020"],
            ].map(([icon, label, val], i) => (
              <div key={i} style={S.introFact}>
                <span style={S.introFactIcon}>{icon}</span>
                <div>
                  <div style={S.introFactLabel}>{label}</div>
                  <div style={S.introFactVal}>{val}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={S.introBio}>
            Sarah has lived through multiple deployments—long stretches of solo
            parenting, no routine, pure uncertainty. When COVID-19 hit in March
            2020, she didn't panic. She'd been here before.
          </div>

          <div style={S.introTask}>
            <span style={{ fontSize: 16, marginRight: 8 }}>🎯</span>
            <div>
              <strong>Your task:</strong> Follow Sarah through 6 moments in her
              first COVID month. For each scene, identify which{" "}
              <em>CTR resilience mechanism</em> she is using.
            </div>
          </div>

          <button onClick={onStart} style={S.startBtn}>
            Start → Day 1
          </button>
        </div>
      </div>
      <div style={S.footer}>6 scenarios · ~5 minutes</div>
    </div>
  );
}

// ── Main Quiz ─────────────────────────────────────────────────
export default function SarahQuiz() {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  // Shuffle choices once per scenario
  const shuffledChoices = useMemo(
    () => scenarios.map(() => shuffle(allMechanisms)),
    []
  );

  if (!started) return <IntroScreen onStart={() => setStarted(true)} />;

  if (done) {
    const msg =
      score === 6
        ? "🏆 Perfect! You've mastered all six mechanisms."
        : score >= 4
        ? "⭐ Strong work—solid grasp of the CTR framework."
        : score >= 2
        ? "📚 Good effort. Review the mechanisms and try again!"
        : "💪 Keep studying—you'll get there!";
    return (
      <div style={S.page}>
        <div style={S.header}>
          <div style={S.headerInner}>
            <div style={S.headerTitle}>Sarah's COVID Week</div>
            <div style={S.headerSub}>Results</div>
          </div>
          <div style={S.progressWrap}>
            <div style={{ ...S.progressBar, width: "100%" }} />
          </div>
        </div>
        <div style={S.card}>
          <div style={{ textAlign: "center", padding: "28px 8px" }}>
            <div style={{ fontSize: 60, marginBottom: 12 }}>
              {score === 6
                ? "🏆"
                : score >= 4
                ? "⭐"
                : score >= 2
                ? "📚"
                : "💪"}
            </div>
            <div style={S.resultLabel}>Final Score</div>
            <div style={S.resultScore}>
              {score}
              <span style={S.resultDenom}>/{scenarios.length}</span>
            </div>
            <div style={S.resultMsg}>{msg}</div>
            <div style={S.divider} />
            <div
              style={{
                fontSize: 12,
                color: "#999",
                marginTop: 18,
                fontStyle: "italic",
              }}
            >
              Fanari et al. (2023) · Communication Theory of Resilience
              (Buzzanell, 2010)
            </div>
            <button
              onClick={() => {
                setCurrent(0);
                setSelected(null);
                setRevealed(false);
                setScore(0);
                setDone(false);
                setStarted(false);
              }}
              style={{ ...S.nextBtn, marginTop: 24 }}
            >
              ↩ Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const scenario = scenarios[current];
  const choices = shuffledChoices[current];
  const IllusComp = Illustrations[scenario.illus];

  function handleSelect(choice) {
    if (revealed) return;
    setSelected(choice);
    setRevealed(true);
    if (choice === scenario.answer) setScore((s) => s + 1);
  }

  function handleNext() {
    if (current + 1 >= scenarios.length) {
      setDone(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setRevealed(false);
    }
  }

  const correct = selected === scenario.answer;

  return (
    <div style={S.page}>
      {/* Header */}
      <div style={S.header}>
        <div style={S.headerInner}>
          <div style={S.headerTitle}>Sarah's COVID Week</div>
          <div style={S.headerSub}>
            CTR Resilience Mechanisms · Fanari et al. (2023)
          </div>
        </div>
        <div style={S.progressWrap}>
          <div
            style={{
              ...S.progressBar,
              width: `${(current / scenarios.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Card */}
      <div style={S.card}>
        {/* Illustration */}
        <div style={S.illusBox}>{IllusComp}</div>

        {/* Day badge */}
        <div style={S.dayRow}>
          <span style={S.dayBadge}>{scenario.day}</span>
          <span style={S.dateText}>{scenario.date}</span>
          <span style={{ marginLeft: "auto", fontSize: 12, color: "#aaa" }}>
            {current + 1}/{scenarios.length}
          </span>
        </div>

        {/* Scene */}
        <p style={S.scene}>{scenario.scene}</p>

        {/* Quote */}
        <div style={S.quoteBlock}>
          <span style={S.quoteMark}>"</span>
          <p style={S.quoteText}>{scenario.quote.replace(/^"|"$/g, "")}</p>
        </div>

        {/* Question */}
        {!revealed && (
          <div style={S.questionLabel}>
            Which CTR resilience mechanism does this illustrate?
          </div>
        )}

        {/* Choices */}
        <div style={S.choicesGrid}>
          {choices.map((choice) => {
            const col = mechanismColors[choice];
            let btnStyle = {
              ...S.choiceBtn,
              background: col.bg,
              borderColor: col.border,
              color: col.text,
            };
            if (revealed) {
              if (choice === scenario.answer)
                btnStyle = { ...btnStyle, borderWidth: 2.5, fontWeight: "700" };
              else if (choice === selected)
                btnStyle = {
                  ...btnStyle,
                  background: "#fee2e2",
                  borderColor: "#c0392b",
                  color: "#c0392b",
                  opacity: 0.7,
                };
              else btnStyle = { ...btnStyle, opacity: 0.3 };
            }
            return (
              <button
                key={choice}
                onClick={() => handleSelect(choice)}
                style={btnStyle}
                disabled={revealed}
              >
                {revealed && choice === scenario.answer && (
                  <span style={{ marginRight: 4 }}>✓ </span>
                )}
                {revealed &&
                  choice === selected &&
                  choice !== scenario.answer && (
                    <span style={{ marginRight: 4 }}>✗ </span>
                  )}
                {choice}
              </button>
            );
          })}
        </div>

        {/* Reveal panel */}
        {revealed && (
          <div style={S.revealBox}>
            <div style={S.revealHeader}>
              <span style={correct ? S.correctText : S.incorrectText}>
                {correct ? "✓ Correct!" : "✗ Not quite—"}
              </span>
              <strong style={{ marginLeft: 6, color: "#1E3356" }}>
                {scenario.answer}
                {scenario.isNew && (
                  <span style={S.newBadge}> ★ New in CTR</span>
                )}
              </strong>
            </div>
            <p style={S.explanation}>{scenario.explanation}</p>
            <div style={S.paperQuoteBox}>
              <span style={{ fontSize: 13, marginRight: 6 }}>📄</span>
              <em style={{ color: "#555", fontSize: 15 }}>
                {scenario.paperQuote}
              </em>
            </div>
            <button onClick={handleNext} style={S.nextBtn}>
              {current + 1 < scenarios.length ? "Next →" : "See Results →"}
            </button>
          </div>
        )}
      </div>

      <div style={S.footer}>
        Score so far: <strong>{score}</strong> / {current + (revealed ? 1 : 0)}
      </div>
    </div>
  );
}

// ── Styles ────────────────────────────────────────────────────
const S = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(160deg,#f0f4fb,#e8f0f8)",
    fontFamily: "Georgia,serif",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    paddingBottom: 40,
  },
  header: {
    width: "100%",
    background: "#1E3356",
    padding: "16px 20px 0",
    boxSizing: "border-box",
  },
  headerInner: { maxWidth: 520, margin: "0 auto", paddingBottom: 12 },
  headerTitle: { color: "#fff", fontSize: 19, fontWeight: "bold" },
  headerSub: {
    color: "#8AAACE",
    fontSize: 13,
    marginTop: 2,
    fontFamily: "'Helvetica Neue',sans-serif",
  },
  progressWrap: {
    width: "100%",
    height: 4,
    background: "rgba(255,255,255,0.15)",
  },
  progressBar: {
    height: "100%",
    background: "#C09000",
    transition: "width 0.4s ease",
  },
  card: {
    width: "100%",
    maxWidth: 520,
    background: "#fff",
    borderRadius: "0 0 20px 20px",
    padding: "0 0 24px",
    boxSizing: "border-box",
    boxShadow: "0 8px 32px rgba(30,51,86,0.10)",
  },
  illusBox: {
    width: "100%",
    height: 240,
    overflow: "hidden",
    borderRadius: "0 0 0 0",
  },
  dayRow: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "14px 18px 0",
  },
  dayBadge: {
    background: "#1E3356",
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
    padding: "3px 10px",
    borderRadius: 20,
    fontFamily: "'Helvetica Neue',sans-serif",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  dateText: {
    fontSize: 13,
    color: "#999",
    fontFamily: "'Helvetica Neue',sans-serif",
  },
  scene: {
    fontSize: 17,
    color: "#333",
    lineHeight: 1.65,
    margin: "12px 18px 14px",
    fontFamily: "'Helvetica Neue',sans-serif",
  },
  quoteBlock: {
    background: "#F7F4EE",
    borderLeft: "4px solid #C09000",
    borderRadius: "0 10px 10px 0",
    padding: "12px 14px 12px 18px",
    margin: "0 18px 16px",
    position: "relative",
  },
  quoteMark: {
    position: "absolute",
    top: -4,
    left: 8,
    fontSize: 36,
    color: "#C09000",
    opacity: 0.25,
    lineHeight: 1,
  },
  quoteText: {
    margin: 0,
    fontSize: 16,
    color: "#4A3000",
    lineHeight: 1.65,
    fontStyle: "italic",
  },
  questionLabel: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#1E3356",
    textTransform: "uppercase",
    letterSpacing: 0.6,
    margin: "0 18px 10px",
    fontFamily: "'Helvetica Neue',sans-serif",
  },
  choicesGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 8,
    padding: "0 18px",
  },
  choiceBtn: {
    border: "1.5px solid",
    borderRadius: 10,
    padding: "11px 8px",
    fontSize: 14,
    fontWeight: "600",
    cursor: "pointer",
    textAlign: "center",
    lineHeight: 1.4,
    transition: "all 0.15s",
    fontFamily: "'Helvetica Neue',sans-serif",
  },
  revealBox: {
    margin: "16px 18px 0",
    background: "#F7F9FD",
    borderRadius: 14,
    padding: "16px 14px",
    border: "1px solid #DDEAF7",
  },
  revealHeader: {
    fontSize: 16,
    marginBottom: 8,
    fontFamily: "'Helvetica Neue',sans-serif",
  },
  correctText: { color: "#175733", fontWeight: "bold" },
  incorrectText: { color: "#c0392b", fontWeight: "bold" },
  explanation: {
    fontSize: 16,
    color: "#333",
    lineHeight: 1.65,
    margin: "0 0 10px",
    fontFamily: "'Helvetica Neue',sans-serif",
  },
  paperQuoteBox: {
    display: "flex",
    alignItems: "flex-start",
    background: "#EEF4FB",
    borderRadius: 8,
    padding: "8px 10px",
    marginBottom: 14,
  },
  nextBtn: {
    width: "100%",
    background: "#1E3356",
    color: "#fff",
    border: "none",
    borderRadius: 12,
    padding: "13px 0",
    fontSize: 17,
    fontWeight: "bold",
    cursor: "pointer",
    fontFamily: "'Helvetica Neue',sans-serif",
  },
  newBadge: {
    background: "#C09000",
    color: "#fff",
    fontSize: 10,
    padding: "2px 6px",
    borderRadius: 8,
    marginLeft: 4,
    fontWeight: "normal",
  },
  footer: {
    marginTop: 14,
    fontSize: 14,
    color: "#999",
    fontFamily: "'Helvetica Neue',sans-serif",
  },
  // Intro
  introTag: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#3A6BA0",
    textTransform: "uppercase",
    letterSpacing: 1,
    fontFamily: "'Helvetica Neue',sans-serif",
    padding: "0 18px",
  },
  introName: {
    fontSize: 24,
    color: "#1E3356",
    margin: "4px 18px 14px",
    fontFamily: "Georgia,serif",
  },
  introFactGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 10,
    padding: "0 18px",
    marginBottom: 16,
  },
  introFact: {
    display: "flex",
    alignItems: "flex-start",
    gap: 8,
    background: "#F7F9FD",
    borderRadius: 10,
    padding: "10px 10px",
  },
  introFactIcon: { fontSize: 18, lineHeight: 1 },
  introFactLabel: {
    fontSize: 12,
    color: "#999",
    fontFamily: "'Helvetica Neue',sans-serif",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  introFactVal: {
    fontSize: 15,
    color: "#1E3356",
    fontFamily: "'Helvetica Neue',sans-serif",
    fontWeight: "600",
    marginTop: 1,
  },
  introBio: {
    fontSize: 16,
    color: "#444",
    lineHeight: 1.7,
    margin: "0 18px 16px",
    fontFamily: "'Helvetica Neue',sans-serif",
  },
  introTask: {
    display: "flex",
    alignItems: "flex-start",
    gap: 4,
    background: "#FEF6E4",
    borderRadius: 12,
    padding: "12px 14px",
    margin: "0 18px 20px",
    fontSize: 15,
    color: "#4A3000",
    lineHeight: 1.6,
    fontFamily: "'Helvetica Neue',sans-serif",
    border: "1px solid #C09000",
  },
  startBtn: {
    width: "calc(100% - 36px)",
    display: "block",
    margin: "0 18px",
    background: "#1E3356",
    color: "#fff",
    border: "none",
    borderRadius: 12,
    padding: "14px 0",
    fontSize: 17,
    fontWeight: "bold",
    cursor: "pointer",
    fontFamily: "'Helvetica Neue',sans-serif",
  },
  resultLabel: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#999",
    textTransform: "uppercase",
    letterSpacing: 1,
    fontFamily: "'Helvetica Neue',sans-serif",
  },
  resultScore: {
    fontSize: 56,
    fontFamily: "Georgia,serif",
    fontWeight: "bold",
    color: "#1E3356",
    lineHeight: 1,
    margin: "6px 0",
  },
  resultDenom: { fontSize: 28, color: "#aaa" },
  resultMsg: {
    fontSize: 16,
    color: "#555",
    margin: "8px 0 20px",
    lineHeight: 1.5,
    fontFamily: "'Helvetica Neue',sans-serif",
  },
  divider: { height: 1, background: "#eee", margin: "0 -8px" },
};
