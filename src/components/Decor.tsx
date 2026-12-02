"use client";

import React, { useState } from "react";
import { Monogram } from "./Monogram";

interface OptionalImageProps {
  hasCustomImage?: boolean;
  className?: string;
}

/**
 * Faint tonal botanical damask silhouette layered behind satin panels,
 * echoing the champagne-taupe floral sheen of the aesthetic.
 */
export function TonalBotanicalPattern({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 420 820"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-[0.11]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="tonal-fade" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#9c846b" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#8c7258" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#7b6149" stopOpacity="0.9" />
          </radialGradient>
        </defs>

        {/* Left botanical cluster */}
        <g fill="url(#tonal-fade)">
          <path d="M-10,120 C24,140 50,185 45,235 C22,218 5,195 -10,168 Z" />
          <path d="M-5,220 C35,235 65,270 72,315 C42,305 18,285 -5,258 Z" />
          <path d="M-10,335 C38,340 72,378 80,432 C46,422 14,398 -10,368 Z" />
          <path d="M-10,460 C28,472 58,512 62,562 C32,550 8,522 -10,492 Z" />
          <path d="M12,185 C44,172 78,184 96,214 C68,218 38,208 12,185 Z" />
          <path d="M16,298 C54,282 88,295 108,325 C78,332 45,322 16,298 Z" />
          <path d="M8,408 C48,395 85,408 102,440 C70,444 38,434 8,408 Z" />
          <circle cx="52" cy="145" r="14" opacity="0.45" />
          <circle cx="68" cy="252" r="18" opacity="0.38" />
          <circle cx="56" cy="370" r="16" opacity="0.42" />
          <circle cx="44" cy="495" r="14" opacity="0.35" />
        </g>

        {/* Right botanical cluster (mirrored) */}
        <g fill="url(#tonal-fade)" transform="translate(420, 0) scale(-1, 1)">
          <path d="M-10,120 C24,140 50,185 45,235 C22,218 5,195 -10,168 Z" />
          <path d="M-5,220 C35,235 65,270 72,315 C42,305 18,285 -5,258 Z" />
          <path d="M-10,335 C38,340 72,378 80,432 C46,422 14,398 -10,368 Z" />
          <path d="M-10,460 C28,472 58,512 62,562 C32,550 8,522 -10,492 Z" />
          <path d="M12,185 C44,172 78,184 96,214 C68,218 38,208 12,185 Z" />
          <path d="M16,298 C54,282 88,295 108,325 C78,332 45,322 16,298 Z" />
          <path d="M8,408 C48,395 85,408 102,440 C70,444 38,434 8,408 Z" />
          <circle cx="52" cy="145" r="14" opacity="0.45" />
          <circle cx="68" cy="252" r="18" opacity="0.38" />
          <circle cx="56" cy="370" r="16" opacity="0.42" />
          <circle cx="44" cy="495" r="14" opacity="0.35" />
        </g>

        {/* Subtle fine botanical stem scrollwork */}
        <g stroke="#8e7459" strokeWidth="1.2" fill="none" opacity="0.4">
          <path d="M10,95 Q65,210 28,340 T44,595" />
          <path d="M410,95 Q355,210 392,340 T376,595" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Crystal chandelier glowing softly at the top of the hero Quran panel.
 * Uses /decor/chandelier.png when present; otherwise renders layered SVG artwork.
 */
export function Chandelier({
  hasCustomImage = false,
  className = "",
}: OptionalImageProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (hasCustomImage && !imgFailed) {
    return (
      <div
        className={`pointer-events-none flex justify-center select-none ${className}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/decor/chandelier.png"
          alt="Crystal chandelier glowing softly above the monogram"
          className="h-28 w-auto object-contain sm:h-32 drop-shadow-[0_4px_18px_rgba(255,226,168,0.5)]"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex justify-center select-none ${className}`}
    >
      <svg
        viewBox="0 0 260 190"
        className="h-32 w-48 sm:h-36 sm:w-52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="chandelier-aura" cx="50%" cy="46%" r="48%">
            <stop offset="0%" stopColor="#ffe2a8" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#ffe2a8" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#ffe2a8" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="bulb-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff9e8" stopOpacity="1" />
            <stop offset="40%" stopColor="#ffe2a8" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#ffe2a8" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="brass-frame" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6a5438" />
            <stop offset="50%" stopColor="#b89a62" />
            <stop offset="100%" stopColor="#58432b" />
          </linearGradient>
          <linearGradient id="crystal-prism" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fffdf7" stopOpacity="0.92" />
            <stop offset="50%" stopColor="#e7dccb" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#9f8b73" stopOpacity="0.58" />
          </linearGradient>
        </defs>

        {/* Warm ambient halo */}
        <ellipse
          cx="130"
          cy="86"
          rx="115"
          ry="74"
          fill="url(#chandelier-aura)"
          className="animate-candle-halo"
        />

        {/* Suspension chain & ceiling canopy */}
        <line
          x1="130"
          y1="0"
          x2="130"
          y2="46"
          stroke="url(#brass-frame)"
          strokeWidth="1.6"
          strokeDasharray="3 2"
        />
        <circle cx="130" cy="48" r="4" fill="url(#brass-frame)" />

        {/* Central crystal column & finials */}
        <path
          d="M126 52 L134 52 L132 124 L128 124 Z"
          fill="url(#brass-frame)"
        />
        <ellipse cx="130" cy="72" rx="8" ry="4" fill="url(#brass-frame)" />
        <ellipse cx="130" cy="112" rx="11" ry="4.5" fill="url(#brass-frame)" />

        {/* Upper scrolled arms */}
        <path
          d="M127 72 C105 68, 92 84, 78 76 C73 73, 71 67, 74 63"
          stroke="url(#brass-frame)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M133 72 C155 68, 168 84, 182 76 C187 73, 189 67, 186 63"
          stroke="url(#brass-frame)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Lower wide sweeping arms */}
        <path
          d="M126 112 C98 118, 72 114, 52 94 C47 89, 46 82, 50 77"
          stroke="url(#brass-frame)"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M134 112 C162 118, 188 114, 208 94 C213 89, 214 82, 210 77"
          stroke="url(#brass-frame)"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M127 112 C110 120, 96 114, 88 98"
          stroke="url(#brass-frame)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M133 112 C150 120, 164 114, 172 98"
          stroke="url(#brass-frame)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Crystal bead swags */}
        <path
          d="M52 84 Q90 122 130 116 Q170 122 208 84"
          stroke="#e5d7c1"
          strokeWidth="1"
          strokeDasharray="1.5 3.5"
          strokeLinecap="round"
          opacity="0.85"
        />
        <path
          d="M75 68 Q102 98 130 94 Q158 98 185 68"
          stroke="#e5d7c1"
          strokeWidth="1"
          strokeDasharray="1.5 3.5"
          strokeLinecap="round"
          opacity="0.8"
        />

        {/* Bobeches & candle stalks */}
        {[
          { x: 50, y: 78 },
          { x: 75, y: 63 },
          { x: 88, y: 97 },
          { x: 172, y: 97 },
          { x: 185, y: 63 },
          { x: 210, y: 78 },
        ].map((c, idx) => (
          <g key={idx}>
            <ellipse cx={c.x} cy={c.y} rx="6" ry="2" fill="url(#brass-frame)" />
            <rect
              x={c.x - 1.8}
              y={c.y - 12}
              width="3.6"
              height="12"
              rx="1"
              fill="#f7f0e4"
            />
            <circle
              cx={c.x}
              cy={c.y - 16}
              r="14"
              fill="url(#bulb-glow)"
              className={
                idx % 2 === 0
                  ? "animate-candle-flicker"
                  : "animate-candle-flicker-delayed"
              }
            />
            <path
              d={`M ${c.x} ${c.y - 21} C ${c.x + 2.5} ${c.y - 17}, ${c.x + 2} ${c.y - 13}, ${c.x} ${c.y - 13} C ${c.x - 2} ${c.y - 13}, ${c.x - 2.5} ${c.y - 17}, ${c.x} ${c.y - 21} Z`}
              fill="#fff7db"
            />
          </g>
        ))}

        {/* Hanging crystal teardrops */}
        {[
          { x: 50, y: 83, h: 16 },
          { x: 75, y: 68, h: 14 },
          { x: 88, y: 102, h: 18 },
          { x: 108, y: 121, h: 20 },
          { x: 130, y: 125, h: 26 },
          { x: 152, y: 121, h: 20 },
          { x: 172, y: 102, h: 18 },
          { x: 185, y: 68, h: 14 },
          { x: 210, y: 83, h: 16 },
        ].map((d, idx) => (
          <g key={idx}>
            <line
              x1={d.x}
              y1={d.y}
              x2={d.x}
              y2={d.y + 5}
              stroke="#b89a62"
              strokeWidth="0.7"
            />
            <path
              d={`M ${d.x} ${d.y + 5} L ${d.x + 3.2} ${d.y + 5 + d.h * 0.62} L ${d.x} ${d.y + 5 + d.h} L ${d.x - 3.2} ${d.y + 5 + d.h * 0.62} Z`}
              fill="url(#crystal-prism)"
              stroke="#7e6952"
              strokeWidth="0.45"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Symmetrical white taper candles with warm flickering flames and dark burgundy
 * dried botanical foliage along the bottom edge.
 * Uses /decor/candles-foliage.png when present; otherwise renders layered SVG artwork.
 */
export function CandlesFoliage({
  hasCustomImage = false,
  className = "",
}: OptionalImageProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (hasCustomImage && !imgFailed) {
    return (
      <div
        className={`pointer-events-none w-full select-none overflow-hidden ${className}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/decor/candles-foliage.png"
          alt="White taper candles with flickering flames nestled in dark burgundy foliage"
          className="mx-auto h-28 w-full object-cover object-bottom sm:h-32"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  const renderCluster = (mirrored: boolean) => (
    <g transform={mirrored ? "translate(420, 0) scale(-1, 1)" : undefined}>
      {/* Back dark burgundy dried foliage layer */}
      <g fill="#45101d" opacity="0.88">
        <path d="M-8,125 C12,86 38,55 62,38 C52,68 38,96 22,125 Z" />
        <path d="M18,125 C34,82 62,56 96,42 C80,74 62,102 44,125 Z" />
        <path d="M46,125 C64,90 92,70 124,62 C106,88 86,108 68,125 Z" />
        <path d="M78,125 C98,96 126,82 152,78 C134,98 114,114 96,125 Z" />
      </g>

      {/* Mid rich burgundy leaves & stems */}
      <g fill="#5a1627" opacity="0.92">
        <path d="M4,125 C14,94 24,68 20,42 C36,64 40,94 30,125 Z" />
        <path d="M34,125 C52,98 76,84 106,84 C88,102 68,116 48,125 Z" />
        <path d="M108,125 C124,106 146,96 170,96 C152,110 134,119 118,125 Z" />
      </g>

      {/* Fine dried berry twigs */}
      <g stroke="#6b1d2e" strokeWidth="1.1" fill="#6b1d2e">
        <path d="M18,120 Q40,72 68,46" fill="none" />
        <circle cx="48" cy="65" r="2.2" />
        <circle cx="58" cy="56" r="1.9" />
        <circle cx="67" cy="48" r="2.1" />
        <path d="M88,122 Q115,92 146,84" fill="none" />
        <circle cx="118" cy="96" r="2" />
        <circle cx="132" cy="89" r="1.8" />
        <circle cx="145" cy="84" r="2" />
      </g>

      {/* Taper Candle 1 (Tall outer) */}
      <g>
        <circle
          cx="46"
          cy="34"
          r="20"
          fill="url(#candle-glow-grad)"
          className="animate-candle-halo"
        />
        <rect
          x="42"
          y="44"
          width="8"
          height="68"
          rx="2"
          fill="url(#taper-wax)"
        />
        <path
          d="M41 112 L51 112 L53 125 L39 125 Z"
          fill="url(#candle-brass)"
        />
        <line
          x1="46"
          y1="44"
          x2="46"
          y2="40"
          stroke="#43101b"
          strokeWidth="0.9"
        />
        <path
          d="M46 27 C49.5 33, 49 39.5, 46 40.5 C43 39.5, 42.5 33, 46 27 Z"
          fill="#ffe2a8"
          className="animate-candle-flicker"
        />
        <path
          d="M46 31 C47.7 34.5, 47.4 38.5, 46 39.2 C44.6 38.5, 44.3 34.5, 46 31 Z"
          fill="#fffdf4"
          className="animate-candle-flicker"
        />
      </g>

      {/* Taper Candle 2 (Medium inner) */}
      <g>
        <circle
          cx="82"
          cy="52"
          r="18"
          fill="url(#candle-glow-grad)"
          className="animate-candle-halo"
        />
        <rect
          x="78.5"
          y="62"
          width="7"
          height="52"
          rx="1.8"
          fill="url(#taper-wax)"
        />
        <path
          d="M77.5 114 L86.5 114 L88.5 125 L75.5 125 Z"
          fill="url(#candle-brass)"
        />
        <line
          x1="82"
          y1="62"
          x2="82"
          y2="58.5"
          stroke="#43101b"
          strokeWidth="0.9"
        />
        <path
          d="M82 46 C85.2 51.5, 84.8 57.5, 82 58.5 C79.2 57.5, 78.8 51.5, 82 46 Z"
          fill="#ffe2a8"
          className="animate-candle-flicker-delayed"
        />
        <path
          d="M82 50 C83.5 53, 83.2 56.8, 82 57.3 C80.8 56.8, 80.5 53, 82 50 Z"
          fill="#fffdf4"
          className="animate-candle-flicker-delayed"
        />
      </g>

      {/* Foreground foliage accent overlapping candle base */}
      <g fill="#3a0b16" opacity="0.95">
        <path d="M12,125 C28,106 44,96 64,98 C50,112 36,120 22,125 Z" />
        <path d="M58,125 C74,108 94,102 114,106 C98,116 82,122 68,125 Z" />
      </g>
    </g>
  );

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full select-none overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 420 125"
        preserveAspectRatio="xMidYMax slice"
        className="h-24 w-full sm:h-28"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="candle-glow-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff7dc" stopOpacity="0.95" />
            <stop offset="40%" stopColor="#ffe2a8" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#ffe2a8" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="taper-wax" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#e8dccb" />
            <stop offset="45%" stopColor="#faf4ea" />
            <stop offset="100%" stopColor="#d9cbb7" />
          </linearGradient>
          <linearGradient id="candle-brass" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7b5e36" />
            <stop offset="50%" stopColor="#c4a66d" />
            <stop offset="100%" stopColor="#654b29" />
          </linearGradient>
        </defs>

        {/* Subtle center connecting dried twigs */}
        <g stroke="#5a1627" strokeWidth="0.9" fill="#5a1627" opacity="0.52">
          <path d="M150,124 Q182,110 210,116 Q238,110 270,124" fill="none" />
          <circle cx="192" cy="114" r="1.6" />
          <circle cx="210" cy="116" r="1.8" />
          <circle cx="228" cy="114" r="1.6" />
        </g>

        {renderCluster(false)}
        {renderCluster(true)}
      </svg>
    </div>
  );
}

/**
 * Delicate burgundy floral vine pattern for the scalloped ivory opening doors.
 */
export function DoorFloralVine({ side }: { side: "left" | "right" }) {
  const isRight = side === "right";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 210 640"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform={isRight ? "translate(210, 0) scale(-1, 1)" : undefined}>
        {/* Primary curving vine stems */}
        <path
          d="M 28 -10 C 66 80, 148 135, 118 235 C 90 325, 42 385, 86 480 C 122 556, 78 615, 38 650"
          stroke="#6b1d2e"
          strokeWidth="1.25"
          fill="none"
          opacity="0.72"
        />
        <path
          d="M 145 -10 C 110 75, 52 145, 76 245 C 102 340, 154 395, 126 500 C 106 572, 145 615, 165 650"
          stroke="#5a1627"
          strokeWidth="1.05"
          fill="none"
          opacity="0.6"
        />
        {/* Fine secondary tendrils */}
        <path
          d="M 96 140 Q 134 118 156 138"
          stroke="#6b1d2e"
          strokeWidth="0.9"
          fill="none"
          opacity="0.62"
        />
        <path
          d="M 88 310 Q 48 294 34 318"
          stroke="#6b1d2e"
          strokeWidth="0.9"
          fill="none"
          opacity="0.62"
        />
        <path
          d="M 98 468 Q 146 446 164 472"
          stroke="#6b1d2e"
          strokeWidth="0.9"
          fill="none"
          opacity="0.62"
        />

        {/* Delicate burgundy leaves along the vines */}
        {[
          { x: 52, y: 58, r: -28 },
          { x: 96, y: 112, r: 22 },
          { x: 138, y: 162, r: -35 },
          { x: 74, y: 205, r: 30 },
          { x: 112, y: 268, r: -20 },
          { x: 58, y: 342, r: 35 },
          { x: 128, y: 382, r: -26 },
          { x: 84, y: 446, r: 28 },
          { x: 136, y: 518, r: -30 },
          { x: 66, y: 572, r: 24 },
        ].map((leaf, i) => (
          <g key={i} transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.r})`}>
            <path
              d="M 0 0 C 7 -7, 15 -5, 19 0 C 14 6, 7 7, 0 0 Z"
              fill="#5a1627"
              opacity="0.72"
            />
            <path
              d="M 0 0 C -6 6, -13 5, -16 0 C -12 -5, -6 -6, 0 0 Z"
              fill="#6b1d2e"
              opacity="0.56"
            />
          </g>
        ))}

        {/* Layered miniature burgundy roses */}
        {[
          { x: 78, y: 84, s: 1.05 },
          { x: 146, y: 136, s: 0.85 },
          { x: 114, y: 230, s: 1.1 },
          { x: 52, y: 312, s: 0.92 },
          { x: 136, y: 416, s: 1.08 },
          { x: 88, y: 492, s: 0.88 },
          { x: 114, y: 568, s: 1.0 },
        ].map((rose, i) => (
          <g
            key={i}
            transform={`translate(${rose.x}, ${rose.y}) scale(${rose.s})`}
          >
            <circle cx="0" cy="0" r="10.5" fill="#6b1d2e" opacity="0.22" />
            <path
              d="M 0 -9 C 6 -9, 10 -4, 9 2 C 8 8, 2 10, -4 9 C -9 7, -10 1, -8 -4 C -6 -8, -3 -9, 0 -9 Z"
              fill="#6b1d2e"
              opacity="0.86"
            />
            <path
              d="M -4 -4 C 0 -7, 6 -5, 6 0 C 6 5, 0 7, -4 4 C -7 1, -6 -2, -4 -4 Z"
              fill="#5a1627"
            />
            <path
              d="M -2 -1 C 0 -3, 3 -2, 3 1 C 2 3, -1 3, -2 1"
              stroke="#e9d8c4"
              strokeWidth="0.75"
              fill="none"
              opacity="0.6"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

/**
 * Raw-edge ivory silk ribbon band tying the double-door card.
 */
export function SilkRibbon({ loosened = false }: { loosened?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative w-full transition-all duration-[1100ms] ease-out ${
        loosened ? "scale-y-90 opacity-0" : "scale-y-100 opacity-100"
      }`}
    >
      {/* Horizontal silk band */}
      <div
        className="relative h-10 w-full shadow-[0_6px_16px_rgba(64,20,30,0.22)]"
        style={{
          background:
            "linear-gradient(180deg, #e8dcc9 0%, #f7f1e7 28%, #efe4d3 55%, #f5ede0 82%, #dfd0bc 100%)",
          borderTop: "1px dashed rgba(154, 130, 102, 0.42)",
          borderBottom: "1px dashed rgba(134, 110, 82, 0.45)",
        }}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "repeating-linear-gradient(90deg, rgba(255,255,255,0.28) 0px, rgba(255,255,255,0.28) 1px, transparent 1px, transparent 4px)",
          }}
        />
      </div>

      {/* Hanging silk ribbon tails beneath the wax seal */}
      <svg
        viewBox="0 0 180 120"
        className="mx-auto -mt-3 h-24 w-40 drop-shadow-[0_6px_12px_rgba(64,20,30,0.2)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="ribbon-tail-l" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#efe4d3" />
            <stop offset="50%" stopColor="#f7f1e7" />
            <stop offset="100%" stopColor="#dccbb6" />
          </linearGradient>
          <linearGradient id="ribbon-tail-r" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ebdecb" />
            <stop offset="55%" stopColor="#f6efe4" />
            <stop offset="100%" stopColor="#d8c6b0" />
          </linearGradient>
        </defs>
        <path
          d="M84 6 C72 34, 54 68, 42 108 L64 114 C72 80, 84 44, 92 10 Z"
          fill="url(#ribbon-tail-l)"
        />
        <path
          d="M96 6 C108 38, 124 72, 136 106 L114 112 C106 78, 94 42, 88 10 Z"
          fill="url(#ribbon-tail-r)"
        />
      </svg>
    </div>
  );
}

/**
 * Hand-pressed burgundy wax seal embossed with the M | A calligraphic monogram.
 */
export function WaxSeal({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
    >
      {/* Organic outer wax disc */}
      <svg
        viewBox="0 0 120 120"
        className="h-24 w-24 sm:h-28 sm:w-28 drop-shadow-[0_8px_18px_rgba(45,8,16,0.45)]"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="wax-body" cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#7c2337" />
            <stop offset="52%" stopColor="#5a1627" />
            <stop offset="88%" stopColor="#430e1b" />
            <stop offset="100%" stopColor="#350914" />
          </radialGradient>
          <radialGradient id="wax-well" cx="60%" cy="62%" r="55%">
            <stop offset="0%" stopColor="#691c2f" />
            <stop offset="75%" stopColor="#4f1221" />
            <stop offset="100%" stopColor="#3d0b17" />
          </radialGradient>
        </defs>

        {/* Irregular hand-stamped outer wax perimeter */}
        <path
          d="M60 4
             C74 4, 89 9, 99 19
             C110 29, 116 44, 115 60
             C116 76, 108 92, 97 102
             C86 112, 71 116, 56 115
             C41 116, 26 110, 17 99
             C7 88, 4 72, 5 57
             C4 41, 12 26, 23 16
             C34 7, 47 4, 60 4 Z"
          fill="url(#wax-body)"
        />
        {/* Raised inner ring rim */}
        <circle
          cx="60"
          cy="60"
          r="43"
          fill="url(#wax-well)"
          stroke="#8a2c42"
          strokeWidth="1.5"
          strokeOpacity="0.6"
        />
        <circle
          cx="60"
          cy="60"
          r="40"
          fill="none"
          stroke="#2c060f"
          strokeWidth="1"
          strokeOpacity="0.55"
        />
      </svg>

      {/* Embossed monogram centered inside the seal */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <Monogram variant="seal" size="sm" />
      </div>
    </div>
  );
}

/**
 * Date line framed between two thin burgundy rules, matching the reference card.
 */
export function BurgundyRuleDate({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`inline-block border-y border-[#5a1627]/75 px-4 py-1.5 ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Subtle animated scroll cue for the end of Section 2.
 */
export function ScrollCue() {
  return (
    <a
      href="#invitation"
      aria-label="Scroll to invitation details"
      className="focus-burgundy animate-scroll-cue inline-flex flex-col items-center gap-1 rounded-full px-3 py-1 text-[#5a1627]/85 transition-colors hover:text-[#5a1627]"
    >
      <span className="small-caps-label font-serif text-[10px] font-bold tracking-[0.26em]">
        Scroll
      </span>
      <svg
        viewBox="0 0 24 14"
        className="h-3 w-5"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M4 3L12 10.5L20 3"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}

/**
 * Classic royal corner filigree + double hairline border for luxury wedding cardstock.
 */
export function CardFrameOrnaments() {
  const corner = (pos: string, transform: string) => (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={`pointer-events-none absolute h-9 w-9 text-[#5a1627]/45 ${pos}`}
      style={{ transform }}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 44 V14 C4 8.5 8.5 4 14 4 H44"
        stroke="#b89a62"
        strokeWidth="1.2"
        strokeOpacity="0.85"
      />
      <path
        d="M9 36 V16 C9 12 12 9 16 9 H36"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <path
        d="M9 19 C13 19 19 13 19 9"
        stroke="#b89a62"
        strokeWidth="1"
        strokeOpacity="0.8"
      />
      <circle cx="12.5" cy="12.5" r="1.6" fill="#b89a62" fillOpacity="0.85" />
    </svg>
  );

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
      {/* Outer beveled card highlight */}
      <div className="absolute inset-0 rounded-[24px] ring-1 ring-inset ring-[#f4ece0]/55" />
      {/* Primary double card frame */}
      <div className="absolute inset-3 rounded-[18px] border border-[#b89a62]/45" />
      <div className="absolute inset-[17px] rounded-[14px] border border-[#5a1627]/18" />
      {/* Four symmetrical corner flourishes */}
      {corner("top-3 left-3", "rotate(0deg)")}
      {corner("top-3 right-3", "scaleX(-1)")}
      {corner("bottom-3 left-3", "scaleY(-1)")}
      {corner("bottom-3 right-3", "scale(-1, -1)")}
    </div>
  );
}
