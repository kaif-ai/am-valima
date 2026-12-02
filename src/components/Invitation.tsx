import React from "react";
import { CONTENT } from "@/lib/content";
import { PanelShell } from "./PanelShell";

/**
 * Section 3: Calligraphic Bismillah header, family invitation intro,
 * Groom details first, classic ampersand, then Bride details ("Daughter of" when brideName is empty).
 */
export function Invitation() {
  const { bismillahArabic, bismillahEnglish, intro, groom, connector, bride } =
    CONTENT.invitation;
  const hasBrideName = bride.brideName.trim().length > 0;

  return (
    <PanelShell id="invitation" ariaLabel="Valima invitation details">
      <div className="flex flex-1 flex-col items-center justify-center px-8 py-12 text-center">
        {/* Bismillah Calligraphic Header */}
        <header className="space-y-1.5">
          <p
            lang="ar"
            dir="rtl"
            className="arabic-text text-2xl sm:text-[27px] leading-relaxed text-[#5a1627]"
          >
            {bismillahArabic}
          </p>
          <p className="font-sans text-[11px] sm:text-xs font-normal tracking-[0.02em] text-[#5a1627]/85">
            {bismillahEnglish}
          </p>
        </header>

        <div className="my-5 flex items-center gap-2.5" aria-hidden="true">
          <span className="h-px w-10 bg-[#5a1627]/30" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#b89a62]" />
          <span className="h-px w-10 bg-[#5a1627]/30" />
        </div>

        {/* Formal Invitation Intro */}
        <p className="max-w-[305px] font-sans text-[13px] sm:text-sm font-normal leading-relaxed text-[#5a1627]/90">
          {intro}
        </p>

        {/* Groom First */}
        <div className="mt-6 space-y-1">
          <h1 className="font-serif text-[28px] sm:text-[31px] font-semibold tracking-[0.02em] leading-snug text-[#5a1627]">
            {groom.name}
          </h1>
          <p className="small-caps-label pt-0.5 font-serif text-xs sm:text-[13px] font-semibold tracking-[0.22em] text-[#6b1d2e]">
            {groom.role}
          </p>
          <p className="font-sans text-[11.5px] sm:text-xs font-normal text-[#5a1627]/85">
            {groom.education}
          </p>
          <p className="pt-2.5 font-serif text-xs italic tracking-[0.06em] text-[#6b1d2e]">
            {groom.relation}
          </p>
          <p className="font-serif text-[17px] sm:text-[18px] font-semibold text-[#5a1627]">
            {groom.parents}
          </p>
          <p className="small-caps-label font-serif text-[11px] font-semibold tracking-[0.2em] text-[#6b1d2e]/90">
            {groom.parentOccupation}
          </p>
        </div>

        {/* Classic Serif Ampersand */}
        <div
          aria-hidden="true"
          className="my-4 flex items-center gap-3 font-serif text-2xl font-medium italic text-[#6b1d2e]"
        >
          <span className="h-px w-8 bg-[#5a1627]/25" />
          <span>{connector}</span>
          <span className="h-px w-8 bg-[#5a1627]/25" />
        </div>

        {/* Bride Second */}
        <div className="space-y-1">
          {hasBrideName ? (
            <>
              <p className="font-serif text-[28px] sm:text-[31px] font-semibold tracking-[0.02em] leading-snug text-[#5a1627]">
                {bride.brideName}
              </p>
              <p className="pt-1.5 font-serif text-xs italic tracking-[0.06em] text-[#6b1d2e]">
                {bride.relation}
              </p>
            </>
          ) : (
            <p className="pt-0.5 font-serif text-[15px] italic tracking-[0.06em] text-[#6b1d2e]">
              {bride.relation}
            </p>
          )}
          <p className="font-serif text-[17px] sm:text-[18px] font-semibold text-[#5a1627]">
            {bride.parents}
          </p>
        </div>
      </div>
    </PanelShell>
  );
}
