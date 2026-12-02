import React from "react";
import { CONTENT } from "@/lib/content";

interface MonogramProps {
  variant?: "burgundy" | "seal" | "ivory";
  size?: "sm" | "md" | "lg" | "xl";
  showCaption?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: "w-11 h-14",
  md: "w-16 h-20",
  lg: "w-28 h-36 sm:w-32 sm:h-40",
  xl: "w-32 h-44 sm:w-36 sm:h-48",
};

/**
 * Original calligraphic monogram interlocking the Urdu/Arabic letters
 * م (Meem) for Mohammed Mujeeb Ahmed and ا (Alif) for the bride.
 *
 * Crafted as filled qalam-nib calligraphy contours (never plain typed text)
 * so both letters remain crisp and legible across seal, hero, and favicon uses.
 */
export function Monogram({
  variant = "burgundy",
  size = "lg",
  showCaption = false,
  className = "",
}: MonogramProps) {
  const uid = React.useId().replace(/:/g, "");
  const gradId = `monogram-grad-${uid}`;
  const embossId = `monogram-emboss-${uid}`;

  const fillRef =
    variant === "seal"
      ? `url(#${embossId})`
      : variant === "ivory"
        ? "#f4ece0"
        : `url(#${gradId})`;

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <svg
        viewBox="0 0 180 230"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={SIZE_MAP[size]}
        role="img"
        aria-label="Calligraphic monogram interlocking Arabic letters Meem and Alif for M and A"
      >
        <defs>
          <linearGradient id={gradId} x1="25%" y1="5%" x2="80%" y2="95%">
            <stop offset="0%" stopColor="#6b1d2e" />
            <stop offset="55%" stopColor="#5a1627" />
            <stop offset="100%" stopColor="#430e1b" />
          </linearGradient>

          {/* Embossed metallic-wax relief for the wax seal */}
          <linearGradient id={embossId} x1="20%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#d9c090" stopOpacity="0.95" />
            <stop offset="48%" stopColor="#b89a62" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#7f5c31" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        <g
          style={
            variant === "seal"
              ? {
                  filter:
                    "drop-shadow(0px 1px 0.6px rgba(34, 6, 12, 0.85)) drop-shadow(0px -0.6px 0.4px rgba(255, 226, 168, 0.28))",
                }
              : undefined
          }
        >
          {/*
            LETTER ا (ALIF):
            Tall, poised calligraphic stroke on the right-center with traditional
            Thuluth top serif (tarwis), subtle S-bowed reed spine, and tapered foot.
          */}
          <path
            d="M 103 22
               C 108 18, 117 17, 122 24
               C 118 29, 114 34, 113 42
               C 112 68, 115 104, 116 138
               C 117 156, 114 170, 108 179
               C 104 185, 97 187, 94 183
               C 98 175, 102 162, 102 142
               C 102 106, 99 68, 99 40
               C 99 31, 100 25, 103 22 Z"
            fill={fillRef}
          />

          {/*
            LETTER م (MEEM) + INTERLOCKING SWASH:
            Teardrop/almond-shaped Meem head on the upper-left with clear open counter,
            curving rightward to weave gracefully across the Alif, then sweeping
            downward in a classic Nasta'liq tail/swash to a fine qalam point.
          */}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M 74 63
               C 86 63, 94 71, 95 82
               C 96 89, 102 91, 112 90
               C 124 89, 134 95, 137 107
               C 141 124, 129 144, 107 159
               C 84 175, 59 188, 49 205
               C 45 212, 43 219, 43 224
               C 38 214, 38 200, 46 187
               C 57 170, 82 155, 102 141
               C 118 130, 126 118, 124 107
               C 122 99, 113 97, 102 99
               C 92 101, 86 105, 76 106
               C 61 107, 50 96, 51 82
               C 52 70, 62 63, 74 63 Z
               M 73 73
               C 66 73, 62 78, 62 84
               C 62 91, 68 96, 75 96
               C 82 96, 86 91, 85 84
               C 84 77, 79 73, 73 73 Z"
            fill={fillRef}
          />

          {/* Secondary fine parallel swash ribbon echoing the Meem descent */}
          <path
            d="M 134 123
               C 132 141, 116 158, 92 174
               C 72 187, 58 197, 54 211
               C 58 202, 73 192, 95 178
               C 121 161, 137 143, 134 123 Z"
            fill={fillRef}
            opacity="0.72"
          />
        </g>
      </svg>

      {showCaption && (
        <div className="mt-2 flex flex-col items-center text-center">
          <p className="small-caps-label font-serif text-sm sm:text-base font-bold tracking-[0.28em] text-[#5a1627]">
            {CONTENT.monogram.initials}
          </p>
          <p className="small-caps-label mt-0.5 font-serif text-xs sm:text-[13px] font-semibold tracking-[0.24em] text-[#5a1627]/95">
            {CONTENT.monogram.date}
          </p>
        </div>
      )}
    </div>
  );
}
