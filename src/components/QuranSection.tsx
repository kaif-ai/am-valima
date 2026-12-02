import React from "react";
import { CONTENT } from "@/lib/content";
import { CandlesFoliage, Chandelier, ScrollCue } from "./Decor";
import { Monogram } from "./Monogram";
import { PanelShell } from "./PanelShell";

interface QuranSectionProps {
  hasChandelierPng?: boolean;
  hasCandlesFoliagePng?: boolean;
}

/**
 * Section 2: Hero panel after opening.
 * Glowing chandelier above the calligraphic M|A monogram, followed by
 * Bismillah, Surah Ar-Rum 30:21 (Arabic + English), scroll cue, and flickering candles.
 */
export function QuranSection({
  hasChandelierPng = false,
  hasCandlesFoliagePng = false,
}: QuranSectionProps) {
  return (
    <PanelShell id="quran" ariaLabel="Quranic verse and monogram">
      {/* Top Chandelier */}
      <div className="pt-1">
        <Chandelier hasCustomImage={hasChandelierPng} />
      </div>

      {/* Monogram + Bismillah + Surah Ar-Rum */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <Monogram variant="burgundy" size="lg" showCaption={true} />

        <div className="mt-4 h-px w-20 bg-[#5a1627]/25" aria-hidden="true" />

        {/* Bismillah */}
        <div className="mt-3.5 space-y-1">
          <p
            lang="ar"
            dir="rtl"
            className="arabic-text text-xl sm:text-[22px] leading-relaxed text-[#5a1627]"
          >
            {CONTENT.quran.bismillahArabic}
          </p>
          <p className="font-sans text-[11px] sm:text-xs font-normal tracking-[0.02em] text-[#5a1627]/85">
            {CONTENT.quran.bismillahEnglish}
          </p>
        </div>

        {/* Quran Verse */}
        <div className="mt-3.5 max-w-[325px] space-y-2">
          <p
            lang="ar"
            dir="rtl"
            className="arabic-text text-lg sm:text-[20px] leading-[1.9] text-[#5a1627]"
          >
            {CONTENT.quran.verseArabic}
          </p>
          <p className="font-sans text-xs sm:text-[13px] font-normal leading-relaxed text-[#5a1627]/90">
            &ldquo;{CONTENT.quran.verseEnglish}&rdquo;
          </p>
          <p className="small-caps-label pt-0.5 font-serif text-[11px] font-semibold tracking-[0.22em] text-[#6b1d2e]">
            {CONTENT.quran.reference}
          </p>
        </div>

        <div className="mt-2.5">
          <ScrollCue />
        </div>
      </div>

      {/* Bottom Candles & Burgundy Foliage */}
      <div className="-mb-px">
        <CandlesFoliage hasCustomImage={hasCandlesFoliagePng} />
      </div>
    </PanelShell>
  );
}
